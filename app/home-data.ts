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
  { title: "Book a call", time: "2 min", text: "Pick a time and answer a few quick questions." },
  { title: "Free teardown", time: "Within 24 hours", text: "A short video of what’s costing you buyers, sent before we talk." },
  { title: "Talk it through", time: "30 min", text: "We go through the teardown, your offer and your goals." },
  { title: "See your plan", time: "Short call", text: "Two or three options, each with a fixed price and a go-live date. Pick one; 50% starts the work." },
  { title: "Build", time: "Up to 8 weeks", text: "Offer, copy, page, checkout and emails, with your review at each stage." },
  { title: "Launch", time: "Launch day", text: "Your bio link points to the new page. The final 50% is due." },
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
