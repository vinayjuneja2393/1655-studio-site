import { limited, sendForm, text } from "../../send-form";
import { ISSUES, OTHER, SELLS, describe } from "../../start-small-options";

export const maxDuration = 15;

// The Sprint form on the pricing section posts here, and Resend emails the answers to Vinay.
const fail = (status: number, error: string) => Response.json({ error }, { status });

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

  if (limited(req)) return fail(429, "too_many");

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
  lines.push("", "Sent from the Sprint form on 1655.studio. Reply to this email to answer them.");

  const status = await sendForm({ subject: `Sprint: ${name}`, lines, replyTo: email });
  return status === 200 ? Response.json({ ok: true }) : fail(status, status === 503 ? "not_configured" : "send_failed");
}
