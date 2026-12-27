import { limited, sendForm, text } from "../../send-form";

export const maxDuration = 15;

const fail = (status: number, error: string) => Response.json({ error }, { status });

// The "Tell me what you sell" form at the bottom of the home page.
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
  const note = text(body.note, 3000, true);
  if (!name || !email || site === null || !note) return fail(400, "invalid");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, "invalid");
  if (limited(req)) return fail(429, "too_many");

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Website: ${site || "not given"}`,
    "",
    note,
    "",
    "Sent from the contact form on 1655.studio. Reply to this email to answer them.",
  ];
  const status = await sendForm({ subject: `New message: ${name}`, lines, replyTo: email });
  return status === 200 ? Response.json({ ok: true }) : fail(status, status === 503 ? "not_configured" : "send_failed");
}
