import { FAQ } from "./faq";
import { WEEKS, WEEKS_NOTE } from "./home-data";
import { EMAIL } from "./links";
import { SERVICES } from "./services-data";

// The free answer engine: no AI, no outside service. It matches the visitor's question to the closest
// FAQ or service answer by keywords. Used when no AI key is set, and as a fallback when the AI errors.

const faq = (start: string) => FAQ.find((f) => f.q.startsWith(start))!.a;
const service = (slug: string) => {
  const sv = SERVICES.find((s) => s.slug === slug)!;
  return `${sv.lede} See everything it includes at 1655.studio/services/${sv.slug}`;
};

const weeks = `${WEEKS.map((w) => `${w.label}: ${w.title}`).join(" ")} ${WEEKS_NOTE}`;

const UNSURE = `I don’t have a good answer for that one. Vinay can help directly: book a quick call at cal.com/1655studio or email ${EMAIL}.`;

/** Each entry: words that point to it, and the answer. Longer phrases count double. */
const ENTRIES: { keys: string[]; answer: string }[] = [
  { keys: ["hi", "hello", "hey", "yo", "hola", "namaste", "sup"], answer: "Hi! Ask me what 1655 builds, how a project runs, what it costs or how to get started." },
  { keys: ["cost", "price", "pricing", "much", "budget", "charge", "fee", "fees", "rate", "rates", "expensive", "cheap", "pay", "payment", "upi", "invoice", "usd"], answer: faq("How much") },
  { keys: ["build", "what do you do", "services", "offer", "make", "get", "deliver", "exactly"], answer: faq("What exactly") },
  { keys: ["what does 1655", "about", "studio", "who are you", "what is 1655"], answer: faq("What does 1655") },
  { keys: ["week", "weeks", "process", "steps", "run", "works", "how does it work", "timeline", "long", "time", "fast", "quick", "deadline"], answer: `Here’s how it usually runs. ${weeks}` },
  { keys: ["right for", "fit", "for me", "coach", "coaches", "creator", "creators", "consultant", "fitness", "podcaster", "podcast", "who is 1655 for", "niche"], answer: faq("Who is 1655") },
  { keys: ["platform", "platforms", "framer", "kajabi", "skool", "circle", "teachable", "thinkific", "podia", "webflow", "wordpress", "switch", "code"], answer: faq("Which platforms") },
  { keys: ["copy", "write", "writing", "words", "copywriting", "copywriter"], answer: faq("Do you write") },
  { keys: ["need from me", "prepare", "materials", "photos", "send you", "brand", "logo"], answer: faq("What do you need") },
  { keys: ["own", "ownership", "edit", "change it", "update", "domain", "hosting"], answer: faq("Do I own") },
  { keys: ["after launch", "support", "maintenance", "care plan", "monthly"], answer: faq("What happens after") },
  { keys: ["guarantee", "results", "promise", "refund", "sales guaranteed"], answer: faq("Can you guarantee") },
  { keys: ["work with", "team", "who will", "vinay", "solo", "india", "timezone", "time zone"], answer: faq("Who will I") },
  { keys: ["contract", "nda", "agreement", "terms"], answer: faq("Is there a contract") },
  { keys: ["start", "book", "call", "contact", "email", "talk", "reach", "not sure", "teardown", "next step"], answer: faq("I’m not sure") },
  { keys: ["real", "human", "person", "bot", "ai", "robot", "are you vinay"], answer: `I’m the studio’s assistant, not Vinay. He answers himself on calls and by email: cal.com/1655studio or ${EMAIL}.` },
  { keys: ["home base", "linktree", "link in bio", "bio link", "stan", "beacons", "website", "site", "landing page", "homepage"], answer: service("home-base") },
  { keys: ["sales page", "launch", "checkout", "stripe", "razorpay", "waitlist", "program page", "cohort"], answer: service("sales-pages") },
  { keys: ["emails", "email list", "funnel", "funnels", "freebie", "lead magnet", "newsletter", "sequence", "kit", "beehiiv", "substack", "manychat", "follow up", "follow-up"], answer: service("emails") },
  { keys: ["community", "course", "membership", "members", "migrate", "migration", "setup", "set up"], answer: service("platforms") },
  { keys: ["path check", "audit", "check my page", "free check"], answer: "The free Sales Path Check takes about a minute: 8 questions about the path from your post to your checkout, then a step-by-step plan you can download. No email needed. Start at 1655.studio/check" },
];

const normalise = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9$ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

export function answerFromFaq(question: string) {
  const q = normalise(question);
  let best = { score: 0, answer: UNSURE };
  for (const entry of ENTRIES) {
    let score = 0;
    for (const key of entry.keys) {
      const k = normalise(key);
      if (q.includes(k)) score += k.trim().includes(" ") ? 2 : 1;
    }
    if (score > best.score) best = { score, answer: entry.answer };
  }
  return best.answer;
}
