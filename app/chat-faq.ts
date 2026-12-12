// The free answer engine: no AI, no outside service. It matches the visitor's question to the closest
// answer by keywords. Used when no AI key is set, and as a fallback when the AI errors.
// Answers are written for a small chat window: two or three short sentences, one link at most.
import { CARE, PLANS, DRAFT, CREDIT, money } from "./home-data";

const PLAN_PRICES = PLANS.map((p) => `${p.name} ${money(p.price)}`).join(", ");

const UNSURE = "Hmm, I’m not sure about that one. Vinay can answer it himself on a quick call: cal.com/1655studio";

/** Each entry: words that point to it, and the answer. Longer phrases count double. */
const ENTRIES: { keys: string[]; answer: string }[] = [
  ...PLANS.slice().reverse().map(plan => ({
    keys: [plan.name.toLowerCase()],
    answer: `${plan.name} costs ${money(plan.price)}. ${plan.line} ${plan.base ? "Includes " + plan.base + " plus " : ""}${plan.highlights.join(", ")}. 1655.studio/#pricing`,
  })),
  {
    keys: ["hi", "hello", "hey", "yo", "hola", "namaste", "sup"],
    answer: "Hey! I can tell you what 1655 builds, how a project runs or what it costs. What do you sell right now?",
  },
  {
    keys: ["cost", "price", "pricing", "much", "budget", "charge", "fee", "fees", "rate", "rates", "expensive", "cheap", "pay", "payment", "upi", "invoice", "usd"],
    answer: `${PLAN_PRICES}. You can start with a ${money(DRAFT.price)} First Draft. ${CREDIT}`,
  },
  {
    keys: ["plan", "plans", "package", "packages", "founder", "discount", "tier", "tiers"],
    answer: `Debut gets buyers to checkout or an application. Main Stage adds a blog, three follow-ups and a platform connection. Headliner adds more offers and six months of content. ${PLAN_PRICES}. See them: 1655.studio/#pricing`,
  },
  {
    keys: ["small", "cheaper", "starter", "smaller", "teardown", "first draft", "draft", "credit", "paid teardown", "$97", "page teardown"],
    answer: `${DRAFT.name} costs ${money(DRAFT.price)}. Get a rewritten first screen and a 15–20 minute video with five fixes in three working days after payment and intake. Start here: 1655.studio/#start-smaller`,
  },
  {
    keys: ["build", "what do you do", "services", "offer", "make", "get", "deliver", "exactly"],
    answer:
      "Four things: the page your bio link opens, sales pages with checkout, emails that follow up for you, and Kajabi, Skool or Circle setup. Most people pick two or three.",
  },
  {
    keys: ["what does 1655", "about", "studio", "who are you", "what is 1655"],
    answer:
      "1655 is Vinay’s one-person studio. He writes your offer, builds the page your bio link opens and sets up checkout and emails, so buyers can pay without DMing you.",
  },
  {
    keys: ["week", "weeks", "process", "steps", "run", "works", "how does it work", "timeline", "long", "time", "fast", "quick", "deadline"],
    answer:
      "Week 1 is words, week 2 is design and build, week 3 wires up checkout and emails, then launch. Debut takes 2–3 weeks, Main Stage 3–4 and Headliner 4–6.",
  },
  {
    keys: ["right for", "fit", "for me", "coach", "coaches", "creator", "creators", "consultant", "fitness", "podcaster", "podcast", "who is 1655 for", "niche"],
    answer:
      "Probably, if you already sell a program, course or coaching people pay for. Fitness, money, business and career coaches are a great fit. What do you sell?",
  },
  {
    keys: ["platform", "platforms", "framer", "kajabi", "skool", "circle", "teachable", "thinkific", "podia", "webflow", "wordpress", "switch", "code"],
    answer:
      "Whatever you already use: pages in Framer or Kajabi, communities on Skool or Circle, emails in Kit or Beehiiv. You only switch if your platform is the problem.",
  },
  {
    keys: ["copy", "write", "writing", "words", "copywriting", "copywriter"],
    answer: "Vinay writes it, from your posts, your clients’ wins and the way you talk. You comment on a doc instead of filling in a blank form.",
  },
  {
    keys: ["need from me", "prepare", "materials", "photos", "send you", "brand", "logo"],
    answer: "Your offer and price, a few photos of you, and any proof you have. Vinay can work with the material you already have.",
  },
  {
    keys: ["own", "ownership", "edit", "change it", "update", "domain", "hosting"],
    answer: "Yes, you own all of it, domain included, and you can edit the text and images yourself.",
  },
  {
    keys: ["after launch", "support", "maintenance", "care plan", "monthly"],
    answer: `Debut and Main Stage include one month of Care and Headliner includes three. ${CARE.text} After that it’s ${money(CARE.price)} a month if you want it.`,
  },
  {
    keys: ["guarantee", "results", "promise", "refund", "sales guaranteed"],
    answer:
      "You see the checkout or application and confirmation email work on mobile before final payment. Vinay fixes any failed step in the agreed test at no extra cost. Sales depend on your audience and offer.",
  },
  {
    keys: ["work with", "team", "who will", "vinay", "solo", "india", "timezone", "time zone"],
    answer: "Vinay, directly. It’s a one-person studio in India, working with clients mostly in the US on calls booked in your time zone.",
  },
  {
    keys: ["contract", "nda", "agreement", "terms"],
    answer: "Yes, a written contract with the scope, price and timeline. An NDA too, if you want one.",
  },
  {
    keys: ["start", "book", "call", "contact", "email", "talk", "reach", "not sure", "teardown", "next step"],
    answer: "Book a call at cal.com/1655studio. Within 24 hours you get a short video of what’s costing you buyers, before you even talk.",
  },
  {
    keys: ["real", "human", "person", "bot", "ai", "robot", "are you vinay"],
    answer: "I’m the studio’s assistant, not Vinay. He answers himself on calls: cal.com/1655studio",
  },
  {
    keys: ["home base", "linktree", "link in bio", "bio link", "stan", "beacons", "website", "site", "landing page", "homepage"],
    answer:
      "A home base is the one page your bio link opens: your offer, price and proof, with one clear button. It replaces Linktree or Stan. More: 1655.studio/services/home-base",
  },
  {
    keys: ["sales page", "launch", "checkout", "stripe", "razorpay", "waitlist", "program page", "cohort"],
    answer: "One long page for one program, with checkout built in, so people can pay right there. More: 1655.studio/services/sales-pages",
  },
  {
    keys: ["emails", "email list", "funnel", "funnels", "freebie", "lead magnet", "newsletter", "sequence", "kit", "beehiiv", "substack", "manychat", "follow up", "follow-up"],
    answer: "A freebie, welcome emails and follow-ups that keep selling while you’re offline. More: 1655.studio/services/emails",
  },
  {
    keys: ["community", "course", "membership", "members", "migrate", "migration", "setup", "set up"],
    answer: "Kajabi, Skool or Circle set up so members can pay, join and start without messaging you. More: 1655.studio/services/platforms",
  },
  {
    keys: ["path check", "audit", "check my page", "free check", "bio link audit"],
    answer: "It’s a free 1-minute audit: 8 yes-or-no questions about your bio link, page and checkout, then a fix plan you can download. No email. 1655.studio/check",
  },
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
