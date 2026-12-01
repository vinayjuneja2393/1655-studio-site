import { convertToModelMessages, createUIMessageStreamResponse, streamText, toUIMessageStream, type UIMessage } from "ai";
import { CHAT_LIMITS } from "../../chat-limits";
import { CHAT_INSTRUCTIONS } from "../../chat-prompt";

export const maxDuration = 30;

const MODEL = "anthropic/claude-haiku-5.5";
const WINDOW_MS = 10 * 60 * 1000;
const PER_WINDOW = 40;

// Best effort: counts live per server instance, which is enough to stop one tab from hammering the route.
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

const plain = (status: number, text: string) =>
  new Response(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return plain(429, "Too many messages for now. Try again in a few minutes, or book a call.");

  let body: { messages?: UIMessage[] };
  try {
    body = await req.json();
  } catch {
    return plain(400, "Bad request.");
  }

  const incoming = Array.isArray(body.messages) ? body.messages : [];
  if (incoming.length === 0) return plain(400, "No message.");
  if (incoming.length > CHAT_LIMITS.messages) {
    return plain(413, "This chat is long enough that a call would be faster. Book one at cal.com/1655studio.");
  }

  // Keep only text from users and the assistant, trimmed, and only the recent part of the conversation.
  const messages = incoming
    .filter((m) => m.role === "user" || m.role === "assistant")
    .slice(-12)
    .map((m) => ({
      ...m,
      parts: m.parts
        .filter((p): p is { type: "text"; text: string } => p.type === "text" && typeof p.text === "string")
        .map((p) => ({ type: "text" as const, text: p.text.slice(0, CHAT_LIMITS.chars) })),
    }))
    .filter((m) => m.parts.length > 0);

  const result = streamText({
    model: MODEL,
    instructions: CHAT_INSTRUCTIONS,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: 350,
    temperature: 0.4,
  });

  return createUIMessageStreamResponse({ stream: toUIMessageStream({ stream: result.stream }) });
}
