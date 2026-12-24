import { lookup as dnsLookup, type LookupAddress } from "node:dns";
import { request as httpRequest, type IncomingMessage } from "node:http";
import { request as httpsRequest } from "node:https";
import { BlockList, isIP, type LookupFunction } from "node:net";
import { createBrotliDecompress, createGunzip, createInflate } from "node:zlib";
import type { ScanError } from "./types";

// Opens a page a visitor typed in. Anything a stranger can point a server at has to be kept away from private
// networks, so every hop (the link, and every redirect after it) is checked at the moment of connecting:
// the address that was approved is the one the socket opens, so a name can't switch to a private one in between.

const AGENT = "Mozilla/5.0 (compatible; 1655SiteCheck/1.0; +https://www.1655.studio/tools)";
const MAX_HOPS = 5;

export class ScanFailure extends Error {
  constructor(public code: ScanError) {
    super(code);
  }
}

const blocked4 = new BlockList();
for (const [net, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15],
  ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
] as const)
  blocked4.addSubnet(net, bits, "ipv4");

// Public IPv6 is 2000::/3. Inside it, these ranges are for documentation or carry an IPv4 address within them.
const public6 = new BlockList();
public6.addSubnet("2000::", 3, "ipv6");
const blocked6 = new BlockList();
for (const [net, bits] of [["2001:db8::", 32], ["2001::", 32], ["2002::", 16], ["3fff::", 20]] as const)
  blocked6.addSubnet(net, bits, "ipv6");

export function isPublic(address: string) {
  const v = isIP(address);
  if (v === 4) return !blocked4.check(address, "ipv4");
  if (v === 6) return public6.check(address, "ipv6") && !blocked6.check(address, "ipv6");
  return false;
}

const safeLookup: LookupFunction = (hostname, options, callback) => {
  dnsLookup(hostname, { all: true, verbatim: true }, (err, found: LookupAddress[]) => {
    if (err) return callback(new ScanFailure("not_found") as NodeJS.ErrnoException, "", 0);
    // One private answer is enough to refuse the name.
    if (!found.length || !found.every((a) => isPublic(a.address)))
      return callback(new ScanFailure("unsafe") as NodeJS.ErrnoException, "", 0);
    if (options.all) return (callback as unknown as (e: null, a: LookupAddress[]) => void)(null, found);
    callback(null, found[0].address, found[0].family);
  });
};

/** Turns what someone typed into a web address, or throws. Only ordinary websites on ordinary ports. */
export function toUrl(input: string): URL {
  const typed = input.trim();
  if (!typed || typed.length > 2000 || /\s/.test(typed)) throw new ScanFailure("bad_link");
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(typed) ? typed : `https://${typed}`);
  } catch {
    throw new ScanFailure("bad_link");
  }
  return assertOpen(url);
}

function assertOpen(url: URL) {
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new ScanFailure("bad_link");
  if (url.username || url.password || url.port) throw new ScanFailure("bad_link");
  const host = url.hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (isIP(host)) throw new ScanFailure("unsafe");
  if (!host.includes(".")) throw new ScanFailure("bad_link");
  if (/\.(local|localhost|internal|intranet|lan|home|corp|test|invalid|example|onion)$/i.test(host)) throw new ScanFailure("unsafe");
  url.hash = "";
  return url;
}

export type Page = {
  /** Where the link ended up after redirects. */
  url: URL;
  status: number;
  headers: IncomingMessage["headers"];
  body: string;
  /** Milliseconds from asking for the final page to its first byte. */
  wait: number;
};

type Limits = { ms: number; bytes: number };

function open(url: URL, signal: AbortSignal): Promise<{ res: IncomingMessage; wait: number }> {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const req = (url.protocol === "https:" ? httpsRequest : httpRequest)(
      url,
      {
        lookup: safeLookup,
        agent: false,
        signal,
        maxHeaderSize: 64 * 1024,
        headers: {
          "User-Agent": AGENT,
          Accept: "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8",
          "Accept-Language": "en",
          "Accept-Encoding": "gzip, deflate, br",
        },
      },
      (res) => resolve({ res, wait: Date.now() - started }),
    );
    req.on("error", reject);
    req.end();
  });
}

function read(res: IncomingMessage, max: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const kind = res.headers["content-encoding"]?.toLowerCase();
    const unpack = kind === "gzip" ? createGunzip() : kind === "br" ? createBrotliDecompress() : kind === "deflate" ? createInflate() : null;
    const chunks: Buffer[] = [];
    let size = 0;
    const stop = (error: Error) => {
      res.destroy();
      unpack?.destroy();
      reject(error);
    };
    res.on("error", stop);
    const out = unpack ? res.pipe(unpack) : res;
    if (unpack) unpack.on("error", stop);
    // Counted after unpacking, so a tiny file that swells into gigabytes is cut off too.
    out.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > max) return stop(new ScanFailure("too_big"));
      chunks.push(chunk);
    });
    out.on("end", () => {
      const charset = /charset=["']?([\w-]+)/i.exec(res.headers["content-type"] ?? "")?.[1] ?? "utf-8";
      const bytes = Buffer.concat(chunks);
      try {
        resolve(new TextDecoder(charset).decode(bytes));
      } catch {
        resolve(new TextDecoder().decode(bytes));
      }
    });
  });
}

export async function fetchPage(start: URL, { ms, bytes }: Limits): Promise<Page> {
  const signal = AbortSignal.timeout(ms);
  let url = start;
  try {
    for (let hop = 0; hop <= MAX_HOPS; hop++) {
      const { res, wait } = await open(url, signal);
      const status = res.statusCode ?? 0;
      const next = res.headers.location;
      if (status >= 300 && status < 400 && next) {
        res.destroy();
        let target: URL;
        try {
          target = new URL(next, url);
        } catch {
          throw new ScanFailure("broken");
        }
        // Some sites spell out the usual port when they redirect. That's fine; anything else isn't.
        url = assertOpen(target);
        continue;
      }
      return { url, status, headers: res.headers, body: await read(res, bytes), wait };
    }
    throw new ScanFailure("broken");
  } catch (error) {
    if (error instanceof ScanFailure) throw error;
    if (signal.aborted) throw new ScanFailure("too_slow");
    const cause = (error as { cause?: unknown }).cause;
    if (cause instanceof ScanFailure) throw cause;
    throw new ScanFailure("not_found");
  }
}

/** A side file such as robots.txt. Never throws: a missing one is an answer too. */
export async function fetchSide(url: URL, limits: Limits): Promise<{ status: number; body: string; type: string } | null> {
  try {
    const page = await fetchPage(url, limits);
    return { status: page.status, body: page.body, type: String(page.headers["content-type"] ?? "") };
  } catch {
    return null;
  }
}
