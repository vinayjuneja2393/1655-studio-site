import { rateLimit } from "../../rate-limit";
import { ScanFailure, toUrl } from "../../scan/fetch-page";
import { readPhone, type LighthouseResult, type PhoneReport } from "../../scan/phone";

export const maxDuration = 60;

// The website analyzer asks for this after its own checks. Google opens the page on a simulated phone, which takes
// 10 to 50 seconds. Needs PAGESPEED_API_KEY in Vercel; without it the page never calls this route.
const KEY = process.env.PAGESPEED_API_KEY;
const API = "https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed";
const WAIT_MS = 55_000;

const limited = rateLimit(8);

// Someone who runs the same page twice in a row gets the same answer, without using up Google's daily allowance.
const KEEP_MS = 5 * 60 * 1000;
const recent = new Map<string, { at: number; report: PhoneReport }>();

const fail = (status: number, error: "bad_link" | "too_many" | "off" | "failed") => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (!KEY) return fail(503, "off");
  let url: URL;
  try {
    const body: { url?: unknown } = await req.json();
    if (typeof body?.url !== "string") return fail(400, "bad_link");
    url = toUrl(body.url);
  } catch (error) {
    return fail(error instanceof ScanFailure ? 422 : 400, "bad_link");
  }
  if (limited(req)) return fail(429, "too_many");

  const now = Date.now();
  for (const [key, entry] of recent) if (now - entry.at > KEEP_MS) recent.delete(key);
  const known = recent.get(url.href);
  if (known) return Response.json(known.report);

  const query = new URLSearchParams([
    ["url", url.href],
    ["strategy", "mobile"],
    ["category", "performance"],
    ["category", "accessibility"],
  ]);
  try {
    // The key travels in a header, so it never ends up in an address that something might log.
    const res = await fetch(`${API}?${query}`, { headers: { "X-Goog-Api-Key": KEY }, cache: "no-store", signal: AbortSignal.timeout(WAIT_MS) });
    if (!res.ok) {
      const reason = await res.json().then((d) => d?.error?.status ?? d?.error?.errors?.[0]?.reason, () => "");
      console.error(`1655 speed: Google answered ${res.status} ${reason ?? ""}`);
      return fail(502, "failed");
    }
    const data: { lighthouseResult?: LighthouseResult } = await res.json();
    const report = readPhone(data.lighthouseResult);
    if (!report) return fail(502, "failed");
    if (recent.size < 200) recent.set(url.href, { at: now, report });
    return Response.json(report);
  } catch (error) {
    console.error("1655 speed: no answer from Google", error instanceof Error ? error.name : "unknown");
    return fail(504, "failed");
  }
}
