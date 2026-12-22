// Home page content. Rendered on the page and reused by the schema and llms files,
// so every place a person or an engine reads says the same thing.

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

export type Plan = {
  name: string;
  price: number;
  /** At least 25% off, ending in 7. For the first 5 clients. */
  founder: number;
  /** The outcome, in the client's words. */
  line: string;
  time: string;
  /** The plan this one builds on: "Everything in Debut, plus". */
  base?: string;
  /** What gets delivered. Concrete enough to check off at handover. **Double asterisks** mark the part to bold on the page. */
  get: string[];
  /** AI tools, set up free. Only Main Stage lists them; Headliner inherits them through Main Stage. */
  ai?: string[];
  /** Months of Care included free after launch. After that, Care is an add-on. */
  care: number;
  main: boolean;
};

/** Every price ends in 7. */
export const PLANS: Plan[] = [
  {
    name: "Debut",
    price: 1497,
    founder: 1117,
    line: "Sell one offer on a site of up to 5 pages. Buyers can pay or apply online.",
    time: "Live in 2–3 weeks",
    get: [
      "A website of **up to 5 pages**",
      "A **sales page** with checkout or an application",
      "**Sales copy** written from your content, and your **site’s words rewritten**",
      "**SEO and AEO** done for you, so Google and AI answers can find you",
      "**How-to videos** made for you, so you can run your content and search yourself",
    ],
    care: 1,
    main: false,
  },
  {
    name: "Main Stage",
    price: 2497,
    founder: 1867,
    line: "Get up to 8 pages, a blog and a connection to your course or community platform.",
    time: "Live in 3–4 weeks",
    base: "Debut",
    get: [
      "A website of **up to 8 pages**",
      "A blog, with **5 to 7 posts** written",
      "One of **Skool, Kajabi or Teachable**, connected and styled to match",
      "A **30-day content plan**: themes, post ideas and hooks",
    ],
    ai: [
      "An **AI that plans posts** in your voice",
      "A **site chat** that answers buyers and sends them to checkout",
      "A **quiz** that collects leads",
      "A **proof wall** built from your clients’ wins",
    ],
    care: 1,
    main: true,
  },
  {
    name: "Headliner",
    price: 4497,
    founder: 3367,
    line: "Connect all your platforms, automate welcome emails and get six months of blog content.",
    time: "Live in 4–6 weeks, then 6 months together",
    base: "Main Stage",
    get: [
      "**Every platform** you sell on, connected",
      "Your email tool set up, with a **welcome sequence**",
      "A **newsletter** and its signup page",
      "**2 more sales pages**, if you need them",
      "Up to **8 blog posts a month**, for **6 months**",
      "Research on **3 to 5 competitors**, to aim your blog posts and AEO",
      "**3 months** of Instagram and LinkedIn posts planned, scheduled and A/B tested with you",
    ],
    care: 3,
    main: false,
  },
];

export const CARE = {
  price: 297,
  text: "Blog posts written or updated, a monthly check on how you show up in Google and AI answers, and up to 10 hours of site edits and copy changes.",
};

/** The one smaller way in. Not a plan, and not discounted by the founder rate. */
export const TEARDOWN = {
  name: "Page Teardown",
  price: 97,
  text: "I’ll follow your bio link all the way to checkout and show you where buyers might hesitate. Within 3 working days, you’ll get a 15–20 minute video, 5 fixes in priority order and a new headline you can put on your page right away.",
  credit: "The $97 comes off any plan you book within 30 days.",
  /** How it differs from the free video sent after a booked call. */
  vsFree: "The free video you get after booking a call covers your single biggest problem. The teardown covers the whole path.",
};

export const STARTING_RATES = `From ${money(PLANS[0].founder)} at the founder rate (regularly ${money(PLANS[0].price)})`;

export const FOUNDER_NOTE = "The first 5 clients get the founder rate (25% off) in return for a video testimonial.";

/** Column heads and one row for the price tables on the service and coach pages. */
export const PRICE_HEAD = ["Plan", "Price", "What you get", "Live in"];
export const planRow = (p: Plan, what: string) => [
  p.name,
  `${money(p.founder)} founder rate, regularly ${money(p.price)}`,
  what,
  p.time.replace("Live in ", ""),
];

/** "1 month" or "3 months". */
export const months = (n: number) => `${n} month${n === 1 ? "" : "s"}`;

/** The bold markers in plan copy are for the page only. Text for the chat, llms files and schema drops them. */
export const plain = (text: string) => text.replaceAll("**", "");

/** A plan's full delivery list as plain text, for the chat, llms files and schema. */
export const planDeliverables = (p: Plan) =>
  [
    p.base && `Everything in ${p.base}`,
    ...p.get,
    p.ai && `AI tools, set up free: ${p.ai.join("; ")}`,
    `${months(p.care)} of Care free after launch, then ${money(CARE.price)} a month if you want to keep it`,
  ]
    .filter((x): x is string => Boolean(x))
    .map(plain)
    .join(". ");

/** One paragraph on plans and prices, shared by the FAQ, the chat and the llms files. */
export const PLANS_SUMMARY = `Founder rates: ${PLANS.map((p) => `${p.name} at ${money(p.founder)} (regularly ${money(p.price)})`).join(", ")}. Every plan includes Care free after launch (1 month, or 3 with Headliner), then it’s ${money(CARE.price)} a month if you want to keep it. ${FOUNDER_NOTE} Not ready for a plan? The ${money(TEARDOWN.price)} ${TEARDOWN.name}: a 15–20 minute video of your path from bio link to payment and the 5 fixes that matter most, in 3 working days. ${TEARDOWN.credit}`;
