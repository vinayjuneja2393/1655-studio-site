// Home page content. Rendered on the page and reused by the schema and llms files,
// so every place a person or an engine reads says the same thing.

/** What you get: shown as outcomes. Prices and exact scope come on the plan call. */
export const OUTCOMES = [
  {
    name: "Front Door",
    outcome: "People who tap your bio link land on a page that sells for you, not a list of links.",
    includes: ["Your offer, written", "A home base built for you", "Proof up front", "One clear next step"],
  },
  {
    name: "Full Path",
    outcome: "Buyers go from your post to paid without waiting on your DMs, and the “not yet” ones get followed up automatically.",
    includes: ["Everything in Front Door", "Checkout", "Email follow-up", "Your course or community platform, connected"],
  },
  {
    name: "Rebuild",
    outcome: "A site that finally looks like what you charge, on a platform that fits how you sell.",
    includes: ["A new site in place of the old one", "Your offer, rewritten", "A move to Kajabi, Skool or custom code"],
  },
];

/** How it works. The plan is presented live on a call (no emailed proposal), then the scope goes in writing. */
export const PROCESS = [
  {
    title: "Book a call",
    time: "2 min",
    text: "Pick a time and answer a few quick questions about what you sell and where the sale happens today.",
  },
  {
    title: "Get your free video teardown",
    time: "Within 24 hours",
    text: "A personal video of what’s costing you buyers right now, in your inbox before we talk. Yours to keep either way.",
  },
  {
    title: "Talk it through",
    time: "30 min call",
    text: "We go through the teardown together, plus your offer, your audience and what you want next.",
  },
  {
    title: "See your plan, live",
    time: "Short second call",
    text: "No 30-page proposal sitting in your inbox. You see two or three options, each with what changes for you, a fixed price and when it goes live. Pick what fits; the scope then goes in writing and 50% starts the work.",
  },
  {
    title: "Build",
    time: "Under 2 weeks to 2 months",
    text: "1655 writes the offer and the copy, builds the page, and wires up checkout and emails. You review at each stage.",
  },
  {
    title: "Launch",
    time: "Launch day",
    text: "Your bio link points to the new page, checkout and emails go live, and the final 50% is due. Optional care after that.",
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
