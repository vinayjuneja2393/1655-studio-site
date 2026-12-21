import { ISSUES, OTHER, SELLS, describe } from "../../start-small-options";

export const maxDuration = 15;

// The start-smaller form on the pricing section posts here, and Resend emails the answers to Vinay.
// Needs RESEND_API_KEY in Vercel. Without it this answers 503 and the form opens a prefilled email
// instead. The sender must be on a domain verified in Resend (1655.studio is).
const KEY = process.env.RESEND_API_KEY;
const FROM = "1655 Studio <forms@1655.studio>";
// Form answers still go to the older inbox until hello@1655.studio is confirmed to receive mail.
const TO = "uxvinayj@gmail.com";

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

/** A trimmed answer, "" when missing, null when it's longer than the form allows. Only the note keeps line breaks. */
function text(value: unknown, max: number, keepLines = false) {
  if (typeof value !== "string") return "";
  const v = value.trim();
  if (v.length > max) return null;
  return keepLines ? v : v.replace(/\s+/g, " ");
}

/** Ticked options, in list order. null unless there's at least one and every one is on the list. */
function picks(value: unknown, allowed: readonly string[]) {
  if (!Array.isArray(value) || value.length === 0) return null;
  const set = new Set(value);
  if (set.size !== value.length || ![...set].every((p) => typeof p === "string" && allowed.includes(p))) return null;
  return allowed.filter((o) => set.has(o));
}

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

  const name = text(body.name, 120);
  const email = text(body.email, 200);
  const site = text(body.site, 300);
  const sells = picks(body.sells, SELLS);
  const sellsOther = text(body.sellsOther, 200);
  const issue = picks(body.issue, ISSUES);
  const issueOther = text(body.issueOther, 200);
  const note = text(body.note, 3000, true);
  const found = text(body.found, 200);

  if (!name || !email || !site || !sells || !issue) return fail(400, "invalid");
  if (sellsOther === null || issueOther === null || note === null || found === null) return fail(400, "invalid");
  if ((sells.includes(OTHER) && !sellsOther) || (issue.includes(OTHER) && !issueOther)) return fail(400, "invalid");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, "invalid");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return fail(429, "too_many");

  if (!KEY) return fail(503, "not_configured");

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Website: ${site}`,
    "",
    `Sells: ${describe(sells, sellsOther).join(", ")}`,
    "",
    "Not working:",
    ...describe(issue, issueOther).map((i) => `- ${i}`),
  ];
  if (note) lines.push("", "Notes:", note);
  if (found) lines.push("", `Found 1655 through: ${found}`);
  lines.push("", "Sent from the start-smaller form on 1655.studio. Reply to this email to answer them.");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `Start smaller: ${name}`,
        text: lines.join("\n"),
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
