import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { convertToModelMessages, createUIMessageStream, createUIMessageStreamResponse, generateText, type UIMessage } from "ai";
import { answerFromFaq } from "../../chat-faq";
import { CHAT_ERRORS, CHAT_LIMITS } from "../../chat-limits";
import { CHAT_INSTRUCTIONS } from "../../chat-prompt";

export const maxDuration = 30;

// Free AI: Google Gemini's free tier (no card). Set GOOGLE_GENERATIVE_AI_API_KEY in Vercel to switch it on.
// Free-tier models get busy ("high demand"), so each request tries these in turn. If all of them fail,
// or the key is missing, or the free daily limit is used up, the chat answers from the FAQ instead.
const KEY = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
const MODELS = ["gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.8-flash"];
const PER_MODEL_MS = 6000;
// Stop trying models after this, so the reply (plus its typing) always lands well inside maxDuration.
const AI_BUDGET_MS = 14000;

// Google only allows the free tier for people outside the EEA, the UK and Switzerland
// (ai.google.dev/gemini-api/terms). Visitors there, or anywhere Vercel can't place, get the FAQ answers.
const NO_FREE_TIER = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH GF GP MQ YT RE MF AX".split(" "),
);
const aiAllowed = (req: Request) => {
  const country = req.headers.get("x-vercel-ip-country");
  return Boolean(KEY && country && !NO_FREE_TIER.has(country));
};

// Pacing, so a reply reads like someone typing instead of a wall of text landing at once.
const THINK_MS = 900; // the "Gathering answers…" pill shows for at least this long
const WORD_MS = 28;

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

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Tells the chat window whether it's talking to the AI or the FAQ, so its label stays honest. */
export function GET(req: Request) {
  return Response.json({ mode: aiAllowed(req) ? "ai" : "faq" });
}

async function reply(messages: UIMessage[], useAi: boolean) {
  const last = messages.filter((m) => m.role === "user").at(-1);
  const question = last?.parts.map((p) => (p.type === "text" ? p.text : "")).join(" ") ?? "";
  if (!useAi || !KEY) return answerFromFaq(question);

  const google = createGoogleGenerativeAI({ apiKey: KEY });
  const modelMessages = await convertToModelMessages(messages);
  const deadline = Date.now() + AI_BUDGET_MS;
  for (const model of MODELS) {
    const timeLeft = Math.min(PER_MODEL_MS, deadline - Date.now());
    if (timeLeft < 1500) break;
    try {
      const { text } = await generateText({
        model: google(model),
        instructions: CHAT_INSTRUCTIONS,
        messages: modelMessages,
        maxOutputTokens: 400,
        temperature: 0.5,
        maxRetries: 0,
        abortSignal: AbortSignal.timeout(timeLeft),
      });
      if (text.trim()) return text.trim();
    } catch (error) {
      console.error(`1655 AI: ${model} failed`, error instanceof Error ? error.message : error);
    }
  }
  return answerFromFaq(question);
}

export async function POST(req: Request) {
  const started = Date.now();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return plain(429, CHAT_ERRORS.tooFast);

  let body: { messages?: UIMessage[] };
  try {
    body = await req.json();
  } catch {
    return plain(400, "Bad request.");
  }

  const incoming = Array.isArray(body.messages) ? body.messages : [];
  if (incoming.length === 0) return plain(400, "No message.");
  if (incoming.length > CHAT_LIMITS.messages) return plain(413, CHAT_ERRORS.tooLong);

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

  const text = await reply(messages, aiAllowed(req));

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      await sleep(THINK_MS - (Date.now() - started));
      const id = crypto.randomUUID();
      writer.write({ type: "text-start", id });
      for (const word of text.match(/\S+\s*/g) ?? [text]) {
        writer.write({ type: "text-delta", id, delta: word });
        await sleep(WORD_MS);
      }
      writer.write({ type: "text-end", id });
    },
  });
  return createUIMessageStreamResponse({ stream });
}
