import { EMAIL } from "../../links";

export const maxDuration = 15;

// The start-smaller form on the pricing section posts here, and Resend emails the answers to Vinay.
// Set RESEND_API_KEY in Vercel to switch it on. Until then this answers 503 and the form opens a
// prefilled email instead. The sender must be on a domain verified in Resend (1655.studio is).
const KEY = process.env.RESEND_API_KEY;
const FROM = "1655 Studio <forms@1655.studio>";

// Longest answer each field accepts. The form never gets near these; they stop junk posts.
const MAX = { name: 120, email: 200, site: 300, sells: 500, issue: 3000 } as const;
type Field = keyof typeof MAX;
const FIELDS = Object.keys(MAX) as Field[];

const WINDOW_MS = 10 * 60 * 1000;
const PER_WINDOW = 5;

// Best effort: counts live per server instance, enough to stop one person from flooding the inbox.
const hits = new Map<string, { count: number; reset: number }>();

function limited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > PER_WINDOW;
}

const fail = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail(400, "bad_request");
  }
  if (!body || typeof body !== "object") return fail(400, "bad_request");

  // Bots fill every field, people never see this one. Pretend it worked.
  if (typeof body.company === "string" && body.company.trim()) return Response.json({ ok: true });

  const v = {} as Record<Field, string>;
  for (const f of FIELDS) {
    const raw = typeof body[f] === "string" ? (body[f] as string).trim() : "";
    if (!raw || raw.length > MAX[f]) return fail(400, "invalid");
    // Only "what isn't working" keeps its line breaks.
    v[f] = f === "issue" ? raw : raw.replace(/\s+/g, " ");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return fail(400, "invalid");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return fail(429, "too_many");

  if (!KEY) return fail(503, "not_configured");

  const text = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Website: ${v.site}`,
    `Sells: ${v.sells}`,
    "",
    "Not working:",
    v.issue,
    "",
    "Sent from the start-smaller form on 1655.studio. Reply to this email to answer them.",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [EMAIL],
        reply_to: v.email,
        subject: `Start smaller: ${v.name}`,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error(`1655 form: Resend answered ${res.status}`);
      return fail(502, "send_failed");
    }
  } catch (error) {
    console.error("1655 form: Resend unreachable", error instanceof Error ? error.message : error);
    return fail(502, "send_failed");
  }

  return Response.json({ ok: true });
}
