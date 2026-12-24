import { checkSeo } from "../../scan/check-seo";
import { checkSite } from "../../scan/check-site";
import { ScanFailure, fetchPage, fetchSide, toUrl, type Page } from "../../scan/fetch-page";
import { readPage } from "../../scan/read-page";
import { parseRobots } from "../../scan/robots";
import type { Report, ScanError } from "../../scan/types";

export const maxDuration = 30;

// The website analyzer and the SEO checker post a link here. It opens that one page (plus robots.txt, the sitemap
// and llms.txt for the SEO checker), reads it and forgets it. Nothing is saved or logged.

const PAGE = { ms: 12_000, bytes: 6_000_000 };
const SIDE = { ms: 6_000, bytes: 1_000_000 };

const WINDOW_MS = 10 * 60 * 1000;
const PER_WINDOW = 15;

// Best effort: counts live per server instance, enough to stop one person from using this to flood a site.
const hits = new Map<string, { count: number; reset: number }>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [key, entry] of hits) if (entry.reset < now) hits.delete(key);
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > PER_WINDOW;
}

const fail = (status: number, error: ScanError) => Response.json({ error }, { status });

/** Turns an answer that isn't a normal page into a reason people can act on. */
function assertPage(page: Page) {
  const challenge = /just a moment|attention required|checking your browser|cf-chl|verify you are human|are you a robot/i.test(page.body.slice(0, 6000));
  if ([401, 403, 406, 429, 451].includes(page.status) || (challenge && page.status !== 200) || page.headers["cf-mitigated"]) throw new ScanFailure("blocked");
  if (page.status === 404 || page.status === 410) throw new ScanFailure("not_found");
  if (page.status !== 200) throw new ScanFailure("broken");
  if (!/html/i.test(String(page.headers["content-type"] ?? "text/html"))) throw new ScanFailure("not_a_page");
}

export async function POST(req: Request) {
  let body: { url?: unknown; kind?: unknown };
  try {
    body = await req.json();
  } catch {
    return fail(400, "bad_link");
  }
  if (typeof body?.url !== "string" || (body.kind !== "site" && body.kind !== "seo")) return fail(400, "bad_link");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return fail(429, "too_many");

  try {
    const page = await fetchPage(toUrl(body.url), PAGE);
    assertPage(page);
    const facts = readPage(page.body);

    if (body.kind === "site") return Response.json({ url: page.url.href, groups: checkSite(page, facts) } satisfies Report);

    const at = (path: string) => new URL(path, page.url.origin);
    const [robots, plainSitemap, llms] = await Promise.all([
      fetchSide(at("/robots.txt"), SIDE),
      fetchSide(at("/sitemap.xml"), SIDE),
      fetchSide(at("/llms.txt"), SIDE),
    ]);
    // robots.txt can say the sitemap is somewhere else. Only followed on the same site.
    let sitemap = plainSitemap;
    const named = robots?.status === 200 ? parseRobots(robots.body).sitemaps[0] : undefined;
    if (named && !(sitemap?.status === 200 && /<(urlset|sitemapindex)[\s>]/i.test(sitemap.body))) {
      try {
        const target = toUrl(new URL(named, page.url.origin).href);
        if (target.hostname.replace(/^www\./, "") === page.url.hostname.replace(/^www\./, "")) sitemap = await fetchSide(target, SIDE);
      } catch {
        // A broken sitemap line is the same as none.
      }
    }
    return Response.json({ url: page.url.href, groups: checkSeo(page, facts, { robots, sitemap, llms }) } satisfies Report);
  } catch (error) {
    if (error instanceof ScanFailure) return fail(422, error.code);
    console.error("1655 scan failed", error instanceof Error ? error.name : "unknown");
    return fail(500, "failed");
  }
}
