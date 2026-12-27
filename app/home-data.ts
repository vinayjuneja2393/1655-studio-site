// Home page content. Rendered on the page and reused by the schema and llms files,
// so every place a person or an engine reads says the same thing.

/** How a project runs. "you" is the client's part in that step. No dates here: they are agreed per project. */
export const WEEKS = [
  {
    label: "Before we start",
    title: "Book a call. Get a free teardown.",
    text: "Pick a time and answer a few questions. Within 24 hours you get a short video of what’s costing you buyers. Then a 30-minute call, your exact price and scope in writing, and the first of 3 payments.",
    you: "Two minutes to book.",
  },
  {
    label: "Words",
    title: "Words first.",
    text: "A kickoff call, then I write your offer and every page from your posts, your clients’ wins and the way you talk. You get a doc to comment on, not a blank form to fill in.",
    you: "About an hour: send your offer, price, photos and proof.",
  },
  {
    label: "Build",
    title: "I build. You keep posting.",
    text: "Design and build happen together. Every couple of days a live preview link lands in your inbox, so you can react from your phone between clients. The second payment is due here.",
    you: "Ten minutes every few days to leave comments.",
  },
  {
    label: "Test",
    title: "I test it like a buyer.",
    text: "Booking and payment get connected, then tested on a phone with real test purchases, the way your buyers will do it. You ask for changes, and 2 rounds are included.",
    you: "Logins for your tools, and your list of changes.",
  },
  {
    label: "Launch",
    title: "Swap the link.",
    text: "You approve it, make the last payment, and your bio link points to the new site. You get how-to videos made on your own pages, then 15 days of support from me.",
    you: "Hit approve. Tell your audience.",
  },
] as const;

export const WEEKS_NOTE =
  "How long it takes depends on your project. You get the dates in writing before you pay.";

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

/** Whole US dollars: 1247 becomes "$1,247". Every price a visitor sees ends in 7. */
export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export type TickItem = { what: string; why: string };
/** Something a visitor can tick at the end of a plan's card. Amounts end in 0, so the total still ends in 7. */
export type Addon = {
  id: string;
  name: string;
  what: string;
  /** What it normally adds. */
  add: number;
  /** How much of that the first 5 clients don't pay, and the line that says so. */
  free?: number;
  freeNote?: string;
};
export type Plan = {
  name: string;
  tagline: string;
  price: number;
  line: string;
  short: string;
  lead: string;
  /** Each line starts with what you get and ends with what it does for you. */
  get: TickItem[];
  addons: Addon[];
};

/** While this is on, the first 5 clients get one platform setup and a month of maintenance free. Turn it off after the fifth. */
export const FIRST_FIVE_OPEN: boolean = true;
/** What an add-on costs right now. */
export const addonPrice = (a: Addon) => a.add - (FIRST_FIVE_OPEN ? (a.free ?? 0) : 0);

/** The two plans. The site gives a starting price; the exact figure is given on the call. */
export const BUILD: Plan = {
  name: "Build",
  tagline: "Let’s get your base ready.",
  price: 997,
  line: "A website that explains what you do, sells your offer and takes the booking or payment.",
  short: "Up to 5 pages, with every word written for you.",
  lead: "What you get",
  get: [
    { what: "Up to 5 pages", why: "that make what you do clear" },
    { what: "1 sales page", why: "that answers what people ask in your DMs" },
    { what: "Every word written", why: "for you, in your voice" },
    { what: "Booking and payment", why: "set up, so people can buy right there" },
    { what: "SEO and AEO", why: "so Google and AI can find you" },
    { what: "An AI file", why: "that knows your offer, buyers and voice" },
    { what: "How-to videos", why: "so you can run it yourself" },
    { what: "15 days of support", why: "after your site is live" },
  ],
  addons: [
    {
      id: "platform",
      name: "Platform setup",
      what: "1 platform, like Kajabi, Teachable or Skool.",
      add: 300,
      free: 300,
      freeNote: "Free for the first 5 clients. $300 after that.",
    },
    {
      id: "contract",
      name: "2-month contract",
      what: "SEO and AEO, 5–7 blogs, and your newsletter and emails set up.",
      add: 300,
    },
  ],
};

export const GROW: Plan = {
  name: "Grow",
  tagline: "Let’s scale your business.",
  price: 2797,
  line: "A 4-month contract. Your site gets bigger, new blogs go out all the way through and we talk every month.",
  short: "Up to 12 pages, blogs and emails, over 4 months.",
  lead: "Everything in Build, plus",
  get: [
    { what: "Up to 12 pages", why: "plus 2 sales or landing pages" },
    { what: "15–20 blogs", why: "on the keywords your buyers search for" },
    { what: "Competitor research", why: "behind your SEO, AEO, blogs and pages" },
    { what: "2 newsletters", why: "plus up to 5 emails, designed and set up" },
    { what: "Up to 3 onboarding or waitlist pages", why: "for launches and new clients" },
    { what: "4 calls with the founder", why: "1 a month, on growing your business" },
    { what: "1 month of support", why: "after the 4 months" },
  ],
  addons: [
    {
      id: "platform",
      name: "Platform setup",
      what: "Up to 3 platforms, like Kajabi, Teachable or Skool.",
      add: 900,
      free: 300,
      freeNote: "1 is free for the first 5 clients. More than one costs $600.",
    },
    { id: "apps", name: "App connections", what: "Zapier, email and up to 5 other apps.", add: 300 },
  ],
};

export const PLANS = [BUILD, GROW];

/** "+$600", or "Free" while the first-5 offer covers all of it. */
export const addonLabel = (a: Addon) => (addonPrice(a) === 0 ? "Free" : `+${money(addonPrice(a))}`);
/** One add-on as a sentence: what it adds, what it is and what the first 5 get. */
const addonLine = (a: Addon) =>
  `${a.name}: ${addonPrice(a) === 0 ? "" : `adds ${money(addonPrice(a))}. `}${a.what}${FIRST_FIVE_OPEN && a.freeNote ? ` ${a.freeNote}` : ""}`;
/** Every add-on in one plain line each, for the FAQ, the chat and the llms files. */
export const ADDON_LINES = PLANS.flatMap((p) => p.addons.map((a) => `${p.name} + ${addonLine(a)}`));
export const ADDONS_NOTE = "Tick them at the end of each plan at 1655.studio/#pricing to see your total.";

export const CARE = {
  name: "Monthly maintenance",
  price: 367,
  text: "Up to 15 hours in total, every month: site edits, copy changes, fixes and a monthly check on how you show up in Google and AI answers.",
  note: "It’s optional, and starts when your support ends.",
  get: [
    { what: "Up to 15 hours", why: "in total, every month" },
    { what: "Site edits", why: "copy changes and fixes" },
    { what: "A monthly check", why: "on how you show up in Google and AI answers" },
    { what: "Optional", why: "and starts when your support ends" },
    ...(FIRST_FIVE_OPEN ? [{ what: "First month free", why: "for the first 5 clients" }] : []),
  ],
};

/** The one smaller way in. Not a plan: one page, with the client's own words. */
export const SPRINT = {
  name: "Sprint Website Design",
  price: 197,
  text: "One page, or a ready-made template, set up for you with your words and photos.",
  short: "One page or a template, set up fast.",
  days: "3–5 days",
  vsPlan: "You send the words. If you want them written for you, that’s Build.",
  get: [
    { what: "One page", why: "or a ready-made template" },
    { what: "Your words and photos", why: "put in place for you" },
    { what: "Live in 3–5 days", why: "" },
  ],
};

/** "From $997", for menus and search descriptions. */
export const from = (p: Plan) => `From ${money(p.price)}`;
export const FROM = from(BUILD);
export const STARTS_AT = `Early investment starts at ${PLANS.map((p) => `${money(p.price)} for ${p.name}`).join(" and ")}`;
export const DATES = "How long it takes depends on your project. You get the dates in writing before you pay.";
export const FIRST_NOTE = "The first 5 clients get 1 platform setup and 1 month of maintenance free, in return for a video testimonial.";
export const EXACT_NOTE = "You get your exact price on the call, before you pay anything.";
export const PAYMENTS = "Both plans are paid in 3 parts: one to start, one in the middle and one before handover.";

/** Rows for the price tables on the service and coach pages. */
export const PRICE_HEAD = ["What", "Price", "What you get", "When"];
export const buildRow = (what: string) => [BUILD.name, from(BUILD), what, "Agreed in writing"];
export const growRow = (what: string) => [GROW.name, from(GROW), what, "4-month contract"];
export const addonRow = (p: Plan, id: string, more = "") => {
  const a = p.addons.find((x) => x.id === id)!;
  const note = FIRST_FIVE_OPEN && a.freeNote ? ` ${a.freeNote}` : "";
  return [`${p.name} + ${a.name.toLowerCase()}`, addonLabel(a), `${a.what}${note}${more}`, "Agreed in writing"];
};
export const SPRINT_ROW = [SPRINT.name, `${money(SPRINT.price)}, one time`, `${SPRINT.text} ${SPRINT.vsPlan}`, SPRINT.days];
export const CARE_ROW = [CARE.name, `${money(CARE.price)} a month`, CARE.text, "Starts after launch"];

/** Whether the second half of a tick line needs a comma before it: "SEO and AEO, so Google and AI can find you". */
export const tickComma = (why: string) => /^(so|copy|and|plus|1 a month)\b/.test(why);
/** A tick line as one string: "Up to 5 pages that make what you do clear". */
export const tick = (x: { what: string; why: string }) => `${x.what}${tickComma(x.why) ? "," : ""} ${x.why}`.trim();

/** Everything in a plan as plain text, for the chat, llms files and schema. */
export const planText = (p: Plan) => `${p.tagline} ${p.line} ${p.lead}: ${p.get.map(tick).join("; ")}.`;
export const ADDONS_TEXT = `${ADDON_LINES.join(" ")} ${ADDONS_NOTE}`;

/** One paragraph on the plans and prices, shared by the FAQ, the chat and the llms files. */
export const PLAN_SUMMARY = `${STARTS_AT}. ${FIRST_NOTE} ${EXACT_NOTE} ${PLANS.map((p) => `${p.name}: ${p.line} ${p.short}`).join(" ")} Optional add-ons: ${ADDON_LINES.join(" ")} ${CARE.name} is ${money(CARE.price)} a month, if you want it. Need something smaller? ${SPRINT.name} is ${money(SPRINT.price)}: ${SPRINT.text} Live in ${SPRINT.days}. ${SPRINT.vsPlan}`;
