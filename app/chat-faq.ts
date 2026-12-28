// The free answer engine: no AI, no outside service. It matches the visitor's question to the closest
// answer by keywords. Used when no AI key is set, and as a fallback when the AI errors.
// Answers are written for a small chat window: two or three short sentences, one link at most.
import { BUILD, CARE, DATES, GROW, SPRINT, STARTS_AT, money } from "./home-data";
import { WHATSAPP_URL } from "./links";

const UNSURE = "Hmm, I’m not sure about that one. Vinay can answer it himself on a quick call: cal.com/1655studio";

/** Each entry: words that point to it, and the answer. Longer phrases count double. */
const ENTRIES: { keys: string[]; answer: string }[] = [
  {
    keys: ["hi", "hello", "hey", "yo", "hola", "namaste", "sup"],
    answer: "Hey! I can tell you what 1655 builds, how a project runs or what it costs. What do you sell right now?",
  },
  {
    keys: ["cost", "price", "pricing", "much", "budget", "charge", "fee", "fees", "rate", "rates", "expensive", "cheap", "pay", "payment", "upi", "invoice", "usd"],
    answer: `${STARTS_AT}. Tick add-ons to see your total: 1655.studio/#pricing`,
  },
  {
    keys: ["plan", "plans", "grow", "scale", "package", "packages", "founder", "discount", "first 5", "free", "tier", "tiers"],
    answer: `Two plans. Build, from ${money(BUILD.price)}: up to 5 pages with the words, booking and payment done. Grow, from ${money(GROW.price)}: a bigger site plus 4 months of blogs, emails and calls. See both: 1655.studio/#pricing`,
  },
  {
    keys: ["add on", "add ons", "addon", "addons", "extra", "extras"],
    answer: "On Build, platform setup is free for the first 5 clients and the 2-month contract adds $500. On Grow, up to 3 platforms adds $600 and app connections add $300. Tick them: 1655.studio/#pricing",
  },
  {
    keys: ["small", "cheaper", "starter", "smaller", "sprint", "one page", "single page", "template"],
    answer: `${SPRINT.name} is ${money(SPRINT.price)}: one page or a template, set up with your words and photos, live in ${SPRINT.days}. Start here: 1655.studio/#sprint`,
  },
  {
    keys: ["build", "what do you do", "services", "offer", "make", "get", "deliver", "exactly"],
    answer:
      "Mainly websites: up to 5 pages, with the words written for you. There’s a smaller Sprint too. On top of that: sales pages, emails, and Kajabi, Skool or Circle setup.",
  },
  {
    keys: ["what does 1655", "about", "studio", "who are you", "what is 1655"],
    answer:
      "1655 is Vinay’s one-person studio. He writes your offer, builds the page your bio link opens and sets up checkout and emails, so buyers can pay without DMing you.",
  },
  {
    keys: ["week", "weeks", "process", "steps", "run", "works", "how does it work", "timeline", "long", "time", "fast", "quick", "deadline"],
    answer: `Words first, then design and build, then I test it, with 2 rounds of changes before launch. ${DATES}`,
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
    answer: "Your offer and price, a few photos of you, and any proof you have. No brand yet? 1655 makes a simple one for you.",
  },
  {
    keys: ["own", "ownership", "edit", "change it", "update", "domain", "hosting"],
    answer: "Yes, you own all of it, domain included, and you can edit the text and images yourself.",
  },
  {
    keys: ["after launch", "support", "maintenance", "care plan", "monthly"],
    answer: `You get 15 days of support with Build, or 1 month with Grow. After that, ${CARE.name.toLowerCase()} is ${money(CARE.price)} a month if you want it: up to 15 hours of edits, fixes and a monthly Google and AI check.`,
  },
  {
    keys: ["guarantee", "results", "promise", "refund", "sales guaranteed"],
    answer:
      "No honest person can promise a revenue number. What Vinay does is fix the spots where buyers drop off, so more of the interest you already get turns into sales.",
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
    keys: ["whatsapp", "message vinay", "text you", "your number", "phone number", "phone", "contact", "email you", "email vinay", "reach"],
    answer: `Message Vinay on WhatsApp: ${WHATSAPP_URL.replace("https://", "")} or email hello@1655.studio. He answers himself.`,
  },
  {
    keys: ["start", "book", "call", "talk", "not sure", "teardown", "next step"],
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
    keys: ["framer", "webflow", "astro", "which platform", "platform picker", "framer or webflow", "kajabi or framer"],
    answer: "It depends on who’ll edit the site and what you sell. The free picker ranks Framer, Webflow, Astro and Kajabi in five questions: 1655.studio/tools/platform-picker",
  },
  {
    keys: ["seo", "aeo", "seo checker", "chatgpt", "google", "found on google", "ai search"],
    answer: "SEO and AEO come with every website. To see how your page does today, try the free checker: 1655.studio/tools/seo-checker",
  },
  {
    keys: ["free tools", "tools", "website analyzer", "analyze my website", "check my website", "check my site"],
    answer: "There are four, no email needed: a website analyzer, an SEO and AEO checker, a platform picker and a bio link audit. 1655.studio/tools",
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
