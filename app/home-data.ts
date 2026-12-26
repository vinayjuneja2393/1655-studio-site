// Home page content. Rendered on the page and reused by the schema and llms files,
// so every place a person or an engine reads says the same thing.

/** How a project runs, start to live in 15 days. "you" is the client's part in that stretch. */
export const WEEKS = [
  {
    label: "Before we start",
    title: "Book a call. Get a free teardown.",
    text: "Pick a time and answer a few questions. Within 24 hours you get a short video of what’s costing you buyers. Then a 30-minute call, your exact price and scope in writing, and the first of 3 payments.",
    you: "Two minutes to book.",
  },
  {
    label: "Days 1–5",
    title: "Words first.",
    text: "A kickoff call, then I write your offer and every page from your posts, your clients’ wins and the way you talk. You get a doc to comment on, not a blank form to fill in.",
    you: "About an hour: send your offer, price, photos and proof.",
  },
  {
    label: "Days 6–11",
    title: "I build. You keep posting.",
    text: "Design and build happen together. Every couple of days a live preview link lands in your inbox, so you can react from your phone between clients. The second payment is due here.",
    you: "Ten minutes every few days to leave comments.",
  },
  {
    label: "Days 12–15",
    title: "I test it like a buyer.",
    text: "Booking and payment get connected, then tested on a phone with real test purchases, the way your buyers will do it. You ask for changes, and 2 rounds are included.",
    you: "Logins for your tools, and your list of changes.",
  },
  {
    label: "Launch",
    title: "Swap the link.",
    text: "You approve it, make the last payment, and your bio link points to the new site. You get how-to videos made on your own pages, then 30 days of help from me.",
    you: "Hit approve. Tell your audience.",
  },
] as const;

export const WEEKS_NOTE =
  "The 15 days start once your first payment and content are in. Add-ons get their own dates, in writing.";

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

/** The one plan. The site gives a starting price; the exact figure is given on the call. */
export const PLAN = {
  name: "The base plan",
  from: 999,
  line: "A website that explains what you do, sells your offer and takes the booking or payment. Written, designed and set up for you.",
  days: 15,
  /** The result first, then what gets delivered to make it happen. */
  get: [
    { outcome: "People get what you do", what: "Up to 5 pages, designed and built for you. Made to work on a phone first." },
    { outcome: "Your offer explains itself", what: "One sales page that answers what people usually ask in your DMs." },
    { outcome: "It sounds like you", what: "Every word is written for you, from your posts, your calls and your client wins." },
    { outcome: "They can book or pay right there", what: "Booking and payment set up, then tested before you go live." },
    { outcome: "Google and AI can find you", what: "Basic SEO and AEO, plus Google Analytics and Search Console, so you see where visitors come from." },
    { outcome: "Your AI knows your business", what: "An AI file (skill.md) with your offer, your buyers and your voice. You get it as a normal document too." },
    { outcome: "You can run it yourself", what: "How-to videos made on your own site, and 30 days of help after launch." },
  ],
  free: ["A links page for your Instagram bio", "3 launch graphics", "5 blog ideas to start with"],
};

/** Extras on top of the plan. No prices on the site: they're quoted on the call. */
export const ADDONS = [
  { name: "Platform setup", outcome: "Get your course or community running", what: "One platform set up for you, like Kajabi, Teachable or Skool." },
  { name: "Emails and newsletter", outcome: "Look after new clients from day one", what: "Onboarding emails written and set up, plus your newsletter design." },
  { name: "Blogs and SEO", outcome: "Give Google and AI more to find", what: "2 months of blogs and SEO: 6 posts on what your buyers search for." },
];
export const ADDONS_NOTE = "You get a price for these on the call. Your base works without them.";

export const CARE = {
  name: "Monthly maintenance",
  price: 297,
  text: "Up to 15 hours in total, every month: site edits, copy changes, fixes and a monthly check on how you show up in Google and AI answers.",
  note: "It’s optional, and starts after your 30 days of help.",
};

/** The one smaller way in. Not a plan. */
export const TEARDOWN = {
  name: "Page Teardown",
  price: 97,
  text: "I’ll follow your bio link all the way to checkout and show you where buyers might hesitate. Within 3 working days, you’ll get a 15–20 minute video, 5 fixes in priority order and a new headline you can put on your page right away.",
  credit: "The $97 comes off your project if you book it within 30 days.",
  /** How it differs from the free video sent after a booked call. */
  vsFree: "The free video you get after booking a call covers your single biggest problem. The teardown covers the whole path.",
};

/** "From $999", for menus, search descriptions and tables. */
export const FROM = `From ${money(PLAN.from)}`;
export const STARTS_AT = `Early investment starts at ${money(PLAN.from)}`;
export const LIVE_IN = `${PLAN.days} days`;
export const EARLY_NOTE = "That’s for the first 5 clients, in return for a video testimonial.";
export const EXACT_NOTE = "You get your exact price on the call, before you pay anything.";
export const PAYMENTS = "You pay in 3 parts: one to start, one in the middle and one before handover.";

/** Rows for the price tables on the service and coach pages. */
export const PRICE_HEAD = ["What", "Price", "What you get", "When"];
export const planRow = (what: string) => [PLAN.name, FROM, what, LIVE_IN];
export const addonRow = (name: string, what: string) => [name, "Quoted on the call", what, "Agreed in writing"];
export const CARE_ROW = [CARE.name, `${money(CARE.price)} a month`, CARE.text, "Starts after launch"];

const list = (items: { outcome: string; what: string }[]) => items.map((x) => `${x.outcome}: ${x.what}`).join(" ");

/** Everything in the plan as plain text, for the chat, llms files and schema. */
export const PLAN_TEXT = `${PLAN.line} ${list(PLAN.get)} Free with it: ${PLAN.free.join(", ")}.`;
export const ADDONS_TEXT = `${ADDONS.map((x) => `${x.name}: ${x.what}`).join(" ")} ${ADDONS_NOTE}`;

/** One paragraph on the plan and prices, shared by the FAQ, the chat and the llms files. */
export const PLAN_SUMMARY = `${STARTS_AT}. ${EARLY_NOTE} ${EXACT_NOTE} The base plan covers up to 5 pages and a sales page with the words written, booking and payment, SEO and AEO, an AI file and how-to videos, live in ${LIVE_IN}. Add-ons (${ADDONS.map((x) => x.name).join(", ")}) are quoted on the call. ${CARE.name} is ${money(CARE.price)} a month, if you want it. Not ready for a full project? The ${money(TEARDOWN.price)} ${TEARDOWN.name}: a 15–20 minute video of your path from bio link to payment and the 5 fixes that matter most, in 3 working days. ${TEARDOWN.credit}`;
