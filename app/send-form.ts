import { EMAIL } from "./links";

// What the site's two forms share: checking an answer, slowing down repeats and emailing the result to Vinay.
// Needs RESEND_API_KEY in Vercel. Without it sendForm answers 503 and the form opens a prefilled email instead.
// The sender must be on a domain verified in Resend (1655.studio is).
const KEY = process.env.RESEND_API_KEY;
const FROM = "1655 Studio <forms@1655.studio>";

const WINDOW_MS = 10 * 60 * 1000;
const PER_WINDOW = 5;

// Best effort: counts live per server instance, enough to stop one person from flooding the inbox.
const hits = new Map<string, { count: number; reset: number }>();

export function limited(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > PER_WINDOW;
}

/** A trimmed answer, "" when missing, null when it's longer than the form allows. Only the note keeps line breaks. */
export function text(value: unknown, max: number, keepLines = false) {
  if (typeof value !== "string") return "";
  const v = value.trim();
  if (v.length > max) return null;
  return keepLines ? v : v.replace(/\s+/g, " ");
}

/** Emails the lines to the studio. Returns the status the route should answer with: 200, 502 or 503. */
export async function sendForm({ subject, lines, replyTo }: { subject: string; lines: string[]; replyTo: string }) {
  if (!KEY) return 503;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [EMAIL], reply_to: replyTo, subject, text: lines.join("\n") }),
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) return 200;
    console.error(`1655 form: Resend answered ${res.status}`);
  } catch (error) {
    console.error("1655 form: Resend unreachable", error instanceof Error ? error.message : error);
  }
  return 502;
}
