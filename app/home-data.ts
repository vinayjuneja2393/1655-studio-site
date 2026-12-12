// Home page content. Rendered on the page and reused by the schema and llms files,
// so every place a person or an engine reads says the same thing.

/** The moment after someone taps the bio link: today, and after a 1655 build. */
export const LANES = {
  today: [
    "A reader taps your bio link.",
    "Nine buttons. Which one is coaching?",
    "“How much is it?” lands in your DMs.",
    "You reply at midnight. Maybe they buy.",
  ],
  after: [
    "A reader taps your bio link.",
    "Your program opens on their phone.",
    "They see the price, the fit and the next step.",
    "They book or pay and get confirmation.",
  ],
};

/** How a typical project runs, week by week. "you" is the client's part that week. */
export const WEEKS = [
  {
    label: "Before we start",
    title: "See what’s in the way.",
    text: "Book a free call. Within 24 hours I’ll send a video of one obstacle I spotted. We agree on the scope, price and launch test in writing. I apply any draft credit, then you pay half to start.",
    you: "Two minutes to book.",
  },
  {
    label: "Week 1",
    title: "Words first.",
    text: "A kickoff call, then I write your offer and page copy from your posts, the questions buyers ask and the way you talk. You get a doc to comment on, not a blank form to fill in.",
    you: "About an hour: send your offer, price, photos and proof.",
  },
  {
    label: "Week 2",
    title: "I build. You keep posting.",
    text: "Design and build happen together. Every couple of days a live preview link lands in your inbox, so you can react from your phone between clients.",
    you: "Ten minutes every few days to leave comments.",
  },
  {
    label: "Week 3",
    title: "Wire it all up.",
    text: "I record a test purchase or application on a phone. You see the confirmation arrive. If a step fails, I fix it at no extra cost and test again.",
    you: "Invite me to the tools we agreed to use.",
  },
  {
    label: "Launch",
    title: "Swap the link.",
    text: "Once you approve the working flow, the second payment is due and your new link goes live. You get a short video on editing it yourself, so you never have to wait on me.",
    you: "Hit approve. Tell your audience.",
  },
] as const;

export const WEEKS_NOTE =
  "Debut takes 2–3 weeks, Main Stage 3–4 and Headliner 4–6. Headliner also includes six months of content after launch.";

/** Concept builds: the kinds of pages 1655 makes, shown as clearly labelled concepts, not client work. */
export const CONCEPTS = [
  {
    name: "Lift Lab",
    who: "Fitness coach",
    offer: "12-week strength program",
    brief: "From nine links and “DM me for price” to one page: the program, the price, client wins up top, and booking right there.",
    services: ["home-base", "sales-pages"],
    mock: {
      bg: "#0d0d0d",
      ink: "#f4f4f0",
      accent: "#d4ff3a",
      headline: "Get strong in 12 weeks.",
      cta: "Book a free call",
      price: "From $1,200 · payment plans",
    },
  },
  {
    name: "Quiet Money",
    who: "Personal finance creator",
    offer: "Paid newsletter + 1:1 coaching",
    brief: "A home base that sends readers to the paid newsletter first, then to coaching when they’re ready, with a welcome series doing the selling in between.",
    services: ["home-base", "emails"],
    mock: {
      bg: "#f3ede2",
      ink: "#1f3d2b",
      accent: "#1f3d2b",
      headline: "Money, minus the panic.",
      cta: "Read the newsletter",
      price: "Coaching from $900",
    },
  },
  {
    name: "Off Air",
    who: "Podcaster",
    offer: "Paid community on Skool",
    brief: "A sales page for the community behind the show, checkout on Skool, and an email sequence for listeners who aren’t ready to join yet.",
    services: ["sales-pages", "platforms", "emails"],
    mock: {
      bg: "#1b1b1f",
      ink: "#f7f3ec",
      accent: "#ff6b2c",
      headline: "The episode ends. This doesn’t.",
      cta: "Join the community",
      price: "$49 a month",
    },
  },
  {
    name: "Method Room",
    who: "Independent consultant",
    offer: "6-week advisory sprint",
    brief: "A quiet, expensive-looking page that names the method, shows the price range and books qualified calls without a single “let’s hop on a call?” DM.",
    services: ["home-base"],
    mock: {
      bg: "#fafaf7",
      ink: "#14213d",
      accent: "#e63946",
      headline: "Fix the bottleneck in six weeks.",
      cta: "Book a 20-minute fit call",
      price: "Sprints from $3,000",
    },
  },
];

/** Tools 1655 builds in, sets up or connects. Order mixes categories so the marquee reads varied. */
export const TOOLS = [
  "Framer",
  "Kajabi",
  "Skool",
  "Kit",
  "Astro",
  "Teachable",
  "Beehiiv",
  "Cal.com",
  "Vercel",
  "Thinkific",
  "Substack",
  "ManyChat",
  "Custom code",
  "Podia",
  "Circle",
  "Calendly",
  "Razorpay",
];

/** Show cents on split payments, keep whole-dollar prices compact. */
export const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;

type Plan = {
  name: string;
  price: number;
  line: string;
  time: string;
  base?: string;
  highlights: string[];
  get: string[];
  care: number;
  cta: string;
};

export const PLANS: Plan[] = [
  {
    name: "Debut",
    price: 1117,
    line: "Let buyers see the price, check the fit and book or pay without waiting for a DM.",
    time: "2–3 weeks",
    highlights: ["Up to 5 pages for one offer", "Sales copy and search setup", "Checkout or application", "Confirmation email and mobile test"],
    get: [
      "**Up to 5 pages.** I design and build a mobile site around one offer, including a sales page that puts the price, fit and next step together.",
      "**Copy for every page.** I turn your posts and the questions in your inbox into a clear pitch, answers to objections and a reason to act.",
      "**Search and AI answers.** I write titles, descriptions and FAQs and add structured data so search engines can read what you sell.",
      "**One way to buy.** I connect Stripe checkout or your booking or application form, then automate an email telling buyers what happens next.",
      "**A recorded phone test.** Watch me start at your bio link and finish in the buyer’s inbox. I fix failed steps and test again before approval.",
      "**How-to videos.** Learn to change a price, publish content and update your search settings without waiting for me.",
    ],
    care: 1,
    cta: "Talk about Debut",
  },
  {
    name: "Main Stage",
    price: 1867,
    line: "Give people who leave without buying a reason to come back. Welcome new members automatically.",
    time: "3–4 weeks",
    base: "Debut",
    highlights: ["Up to 8 pages and 5–7 blog posts", "3 follow-up emails and 1 platform", "30 days of content ideas", "AI planner, chat, quiz and proof wall"],
    get: [
      "**Up to 8 pages total.** A dedicated signup page gives interested visitors a way to hear from you before they’re ready to pay.",
      "**3 automated follow-ups.** I write and schedule emails that answer a buying question, show how the offer works and invite the reader back.",
      "**One connected platform.** I match Kajabi, Skool or Teachable to your site and connect the welcome flow so buyers know where to start.",
      "**A blog with 5–7 posts.** I turn your strongest material into answers to buyer questions. Two launch articles are part of that count.",
      "**A 30-day content plan.** Get themes, hooks and post ideas that lead readers to your offer, plus an AI planner set up to draft in your voice.",
      "**Chat, quiz and proof wall.** A site assistant answers questions and links to checkout. A quiz captures interested leads. A dedicated section collects client wins you have permission to share.",
      "**A review after 30 days.** We look at visits, clicks and completed bookings or purchases where tracking allows, then pick what to improve first.",
    ],
    care: 1,
    cta: "Talk about Main Stage",
  },
  {
    name: "Headliner",
    price: 3367,
    line: "Sell several offers from one site and keep sending readers to the right one for six months.",
    time: "4–6 weeks + 6 months of content",
    base: "Main Stage",
    highlights: ["Up to 2 more sales pages", "All sales platforms and newsletter", "Up to 8 articles a month for 6 months", "3 months of Instagram and LinkedIn"],
    get: [
      "**Up to 2 extra sales pages.** Give each additional offer its own pitch, price and next step so visitors land on the right checkout.",
      "**All your sales platforms.** I connect the tools we list in your scope and test each agreed route from the site to purchase or application.",
      "**Newsletter and welcome emails.** I set up your email tool, newsletter signup page and welcome sequence so new readers meet your offers in order.",
      "**Research on 3–5 competitors.** I find questions their pages leave unanswered and use them to plan articles for search and AI answers.",
      "**Six months of articles.** I write up to 8 blog posts a month after launch, each pointing readers to a relevant offer or signup.",
      "**Three months of social posts.** We plan, schedule and A/B test Instagram and LinkedIn posts to see which hooks bring people to your site.",
    ],
    care: 3,
    cta: "Talk about Headliner",
  },
];

export const CARE = {
  price: 297,
  text: "Each month I test the buying process, check how you appear in search and AI answers, write or refresh blog posts and handle up to 10 hours of site and copy edits.",
};

export const DRAFT = {
  name: "First Draft",
  price: 97,
  text: "I rewrite the first screen of your sales page and record a 15–20 minute walkthrough of five fixes from bio to checkout. You get editable copy within three working days of payment and receipt of your offer details.",
  vsFree: "The free call includes a short video about one obstacle. First Draft gives you finished copy you can publish yourself.",
};

export const CREDIT = `Book any build within 30 days of receiving your draft and I’ll credit the full ${money(DRAFT.price)}.`;
export const TERMS = "Pay half to start. I’ll record a purchase or application on a phone, from your bio link to the confirmation email. If a step fails, I fix it free. Pay the balance when you approve the working site.";
export const plain = (text: string) => text.replaceAll("**", "");
export const careLabel = (months: number) => `${months} month${months === 1 ? "" : "s"} of Care included`;
export const planDeliverables = (p: Plan) =>
  [p.base && `Everything in ${p.base}.`, ...p.get, `${careLabel(p.care)}, then an optional ${money(CARE.price)} per month`]
    .filter((x): x is string => Boolean(x))
    .map(plain)
    .join(" ");

export const PLANS_SUMMARY = `${DRAFT.name} costs ${money(DRAFT.price)}. ${CREDIT} ${PLANS.map(p => `${p.name} costs ${money(p.price)} with ${careLabel(p.care)}.`).join(" ")} ${TERMS}`;
