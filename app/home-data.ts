// Home page content. Rendered on the page and reused by the schema and llms files,
// so every place a person or an engine reads says the same thing.

/** The moment after someone taps the bio link: today, and after a 1655 build. */
export const LANES = {
  today: [
    "A post does well.",
    "Your bio link opens nine buttons.",
    "“How much is it?” lands in your DMs.",
    "You reply at midnight. Maybe they buy.",
  ],
  after: [
    "A post does well.",
    "Your bio link opens one page that sells.",
    "They see the offer, the price and the proof.",
    "They book or pay. You were asleep.",
  ],
};

/** How a typical project runs, week by week. "you" is the client's part that week. */
export const WEEKS = [
  {
    label: "Before we start",
    title: "Book a call. Get a free teardown.",
    text: "Pick a time and answer a few questions. Within 24 hours you get a short video of what’s costing you buyers. Then a 30-minute call, a plan with fixed prices, and 50% to start.",
    you: "Two minutes to book.",
  },
  {
    label: "Week 1",
    title: "Words first.",
    text: "A kickoff call, then I write your offer and page copy from your posts, your clients’ wins and the way you talk. You get a doc to comment on, not a blank form to fill in.",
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
    text: "Checkout, emails and your course or community platform get connected, then tested with real test purchases on a phone, the way your buyers will do it.",
    you: "Logins for your tools. That’s it.",
  },
  {
    label: "Launch",
    title: "Swap the link.",
    text: "You approve it, your bio link points to the new page, and the final 50% is due. You get a short video on editing it yourself, so you never have to wait on me.",
    you: "Hit approve. Tell your audience.",
  },
] as const;

export const WEEKS_NOTE =
  "Smaller projects fit all of this into under two weeks. A full rebuild can stretch it to eight. Your exact dates go in your scope before you pay.";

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

/** Whole US dollars: 1497 becomes "$1,497". */
export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

type Plan = {
  name: string;
  price: number;
  /** At least 25% off, ending in 7. For the first 3 clients. */
  founder: number;
  /** The outcome, in the client's words. */
  line: string;
  time: string;
  /** The plan this one builds on: "Everything in Open, plus". */
  base?: string;
  /** What gets delivered. Concrete enough to check off at handover. */
  get: string[];
  /** AI tools, set up free. Only Run lists them; Grow inherits them through Run. */
  ai?: string[];
  main: boolean;
};

/** Every price ends in 7. */
export const PLANS: Plan[] = [
  {
    name: "Open",
    price: 1497,
    founder: 1117,
    line: "Your business online, ready to sell.",
    time: "Live in 2–3 weeks",
    get: [
      "A website of up to 4 pages",
      "A sales page with checkout or an application",
      "Every word written for you",
      "Search setup so Google and AI answers can find you (SEO and AEO)",
      "A short video on editing it yourself",
      "30 days of fixes after launch",
    ],
    main: false,
  },
  {
    name: "Run",
    price: 2497,
    founder: 1867,
    line: "Your whole business online, and you in control of it.",
    time: "Live in 3–4 weeks",
    base: "Open",
    get: [
      "A blog, with 3 posts written",
      "One of Skool, Kajabi or Teachable, connected and styled to match",
      "A 30-day content plan: themes, post ideas and hooks",
    ],
    ai: [
      "An AI that plans posts in your voice",
      "A site chat that answers buyers and sends them to checkout",
      "A quiz that collects leads",
      "A proof wall built from your clients’ wins",
    ],
    main: true,
  },
  {
    name: "Grow",
    price: 4497,
    founder: 3367,
    line: "Everything connected, and two months of content run with you.",
    time: "Live in 4–6 weeks, then 2 months together",
    base: "Run",
    get: [
      "Every platform you sell on, connected",
      "Your email tool set up, with a welcome sequence",
      "A newsletter and its signup page",
      "2 more sales pages, 3 in all",
      "6 blog posts instead of 3",
      "Research into what’s working for 3 to 5 competitors",
      "2 months of Instagram and LinkedIn posts planned, scheduled and A/B tested with you",
      "A handover: the plan, the test results and how to keep going",
    ],
    main: false,
  },
];

export const CARE = {
  price: 297,
  text: "Blog posts written or updated, a monthly check on how you show up in Google and AI answers, and up to 10 hours of site edits.",
};

/** Smaller ways in. Not plans. */
export const SMALL_OFFERS = { teardown: 97, sprint: 597 };

export const FOUNDER_NOTE = "The first 3 clients get 25% off, in return for a case study.";

/** A plan's full delivery list as plain text, for the chat, llms files and schema. */
export const planDeliverables = (p: Plan) =>
  [p.base && `Everything in ${p.base}`, ...p.get, p.ai && `AI tools, set up free: ${p.ai.join("; ")}`]
    .filter(Boolean)
    .join(". ");

/** One paragraph on plans and prices, shared by the FAQ, the chat and the llms files. */
export const PLANS_SUMMARY = `Three plans: ${PLANS.map((p) => `${p.name} at ${money(p.price)}`).join(", ")}. Care is ${money(CARE.price)} a month after launch. ${FOUNDER_NOTE} Not ready for a plan? A ${money(SMALL_OFFERS.teardown)} teardown of your page, or one page live in 7 days for ${money(SMALL_OFFERS.sprint)}.`;
