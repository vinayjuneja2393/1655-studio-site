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

/**
 * The three plans. "changes" is what's different for the client; "includes" is the build behind it.
 * Every price ends in 7. "founder" is at least 25% off, for the first 3 clients.
 */
export const PLANS = [
  {
    name: "Open",
    price: 1497,
    founder: 1117,
    line: "Your business online, ready to sell.",
    changes: [
      "People see who you help, your proof and your price.",
      "They can buy or book without messaging you.",
      "Set up to be found on Google and in AI answers.",
    ],
    time: "2–3 weeks",
    includes: "Website, sales page and search setup (SEO and AEO), every word written for you.",
    main: false,
  },
  {
    name: "Run",
    price: 2497,
    founder: 1867,
    line: "Your whole business online, and you in control of it.",
    changes: [
      "Your site, sales page, blog and course work as one.",
      "You know what to post next, with AI that plans in your voice.",
      "Your site answers buyers and collects leads while you’re busy.",
    ],
    time: "3–4 weeks",
    includes:
      "Everything in Open, plus a blog with 3 posts, one of Skool, Kajabi or Teachable connected, a 30-day content plan, and every AI tool free.",
    main: true,
  },
  {
    name: "Grow",
    price: 4497,
    founder: 3367,
    line: "Everything connected, and two months of content run with you.",
    changes: [
      "Every platform you sell on, working together.",
      "Emails and a newsletter from day one.",
      "For 2 months I plan, schedule and test your content with you.",
    ],
    time: "4–6 weeks, then 2 months together",
    includes:
      "Everything in Run, plus every platform you sell on, email and newsletter setup, 2 more sales pages, competitor research, and Instagram and LinkedIn content planned, scheduled and A/B tested for 2 months.",
    main: false,
  },
];

export const CARE = {
  price: 297,
  text: "Blogs written or updated, a monthly search check and site edits, every month after launch.",
};

/** Smaller ways in. Not plans. */
export const SMALL_OFFERS = { teardown: 97, sprint: 597 };

export const FOUNDER_NOTE = "The first 3 clients get 25% off any plan, in return for a case study.";

/** One paragraph on plans and prices, shared by the FAQ, the chat and the llms files. */
export const PLANS_SUMMARY = `Three plans: ${PLANS.map((p) => `${p.name} at ${money(p.price)}`).join(", ")}. Care is ${money(CARE.price)} a month after launch. ${FOUNDER_NOTE} Not ready for a plan? A ${money(SMALL_OFFERS.teardown)} teardown of your page, or one page live in 7 days for ${money(SMALL_OFFERS.sprint)}.`;
