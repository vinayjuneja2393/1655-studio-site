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
  "Debut takes 2–3 weeks. Main Stage takes 3–4. We agree on dates before you pay.";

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
  get: string[];
  main: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Debut",
    price: 1117,
    line: "Let buyers book or pay straight from your bio.",
    time: "Live in 2–3 weeks",
    get: [
      "**One offer, up to five pages** including the sales page. I write and design them all.",
      "**Checkout or application** connected to your existing account.",
      "**Confirmation email** with the next step, written and automated.",
      "**A recorded mobile test** from your bio link to the confirmation.",
      "**Handoff video** so you can update your offer yourself.",
    ],
    main: true,
  },
  {
    name: "Main Stage",
    price: 1867,
    line: "Follow up with interested buyers and welcome new members automatically.",
    time: "Live in 3–4 weeks",
    base: "Debut",
    get: [
      "**Up to eight pages total**, including a signup page for people still deciding.",
      "**Three follow-up emails** written and scheduled for subscribers.",
      "**One course or community connection** for Kajabi, Skool or Teachable.",
      "**Two launch articles** adapted from your best posts.",
      "**A 30-day review** of visits, clicks and completed bookings or purchases where tracking is available.",
    ],
    main: false,
  },
];

export const CARE = {
  price: 297,
  text: "A monthly check of the buying process and up to two hours of copy or site edits. I quote new pages and articles separately.",
};

export const DRAFT = {
  name: "First Draft",
  price: 97,
  text: "I rewrite the first screen of your sales page and record a walkthrough of five fixes from bio to checkout. You get editable copy within three working days of payment and receipt of your offer details.",
  vsFree: "The free call includes a short video about one obstacle. First Draft gives you finished copy you can publish yourself.",
};

export const CREDIT = `Book either build within 30 days of receiving your draft and I’ll credit the full ${money(DRAFT.price)}.`;
export const TERMS = "Pay half to start, after any draft credit. I’ll record a test purchase or application on a phone, right through to the confirmation email. If a step fails, I fix it at no extra cost before you pay the rest.";
export const plain = (text: string) => text.replaceAll("**", "");
export const planDeliverables = (p: Plan) =>
  [p.base && `Everything in ${p.base}`, ...p.get, `One month of Care included, then an optional ${money(CARE.price)} per month`]
    .filter((x): x is string => Boolean(x))
    .map(plain)
    .join(" ");

export const PLANS_SUMMARY = `${DRAFT.name} costs ${money(DRAFT.price)}. ${CREDIT} Full builds are ${PLANS.map(p => `${money(p.price)} for ${p.name}`).join(" or ")}. Each includes a month of Care. ${TERMS}`;
