// The "Websites for coaches" page: the words people search and ask AI for, with the price in plain sight.
// The page, its schema and the llms files all read from here.

import { ADDONS, CARE_ROW, EARLY_NOTE, DATES, BUILD, EXACT_NOTE, FROM, SPRINT_ROW, STARTS_AT, addonRow, buildRow, growRow, money } from "./home-data";

export const COACH_PAGE = {
  path: "/websites-for-coaches",
  topic: "Websites for coaches",
  seoTitle: "Websites for coaches, written and built",
  seoDescription: `Websites for coaches from ${money(BUILD.early)}: up to 5 pages, a sales page for your program, booking or checkout, and every word written.`,
  headline: ["Get found.", "Get booked."],
  lede: `I write, design and build websites for coaches. You get up to 5 pages, with a sales page for your main program and booking or checkout set up. ${FROM}.`,

  priceTitle: "What does a coaching website cost?",
  priceRows: [
    buildRow("Up to 5 pages and a sales page, with every word written, booking or payment set up, and SEO and AEO done."),
    growRow("Everything in Build, with up to 12 pages, 2 sales or landing pages, 15–20 blogs, 2 newsletters and 3 platforms set up."),
    ...ADDONS.map((x) => addonRow(x.name, x.what)),
    CARE_ROW,
    SPRINT_ROW,
  ],
  priceNote: `${STARTS_AT}. ${EARLY_NOTE} ${EXACT_NOTE}`,

  pagesTitle: "What goes on a coaching website?",
  pages: [
    { title: "Home", text: "Who you help, what changes for them, and one button. A stranger should get it in five seconds." },
    { title: "Your program", text: "The sales page: what’s in it, who it’s for, what it costs and the questions people ask before they pay." },
    { title: "About you", text: "Your story, kept to the parts that help someone decide to trust you." },
    { title: "Client wins", text: "Kind words and results from people like your next client, used with their permission." },
    { title: "Book or pay", text: "A calendar for calls, an application, or a checkout. It works on a phone and gets tested before launch." },
    { title: "Set up for search", text: "Clear titles, fast pages and answers written the way people ask, so Google and ChatGPT can read all of it." },
  ],

  kindsTitle: "Which coach are you?",
  kinds: [
    {
      title: "Life coach websites",
      text: "A life coach website has to earn trust before anything else. The first screen says who you help in plain words, shows one kind message from a client, and offers a short call.",
    },
    {
      title: "Business coach websites",
      text: "A business coach website has to show how you work. It names your method, gives the price or a range, and puts each result next to the person who got it.",
    },
    {
      title: "Fitness and wellness coach websites",
      text: "A fitness coach website should show what a week looks like. It covers the plan, the time it takes and what clients need at home, then the price.",
    },
    {
      title: "Career and executive coach websites",
      text: "An executive coach website gets compared quietly before anyone writes to you. It says who you’ve worked with, how long coaching takes and how private it is.",
    },
  ],

  goodFit: [
    "You sell coaching or a program that has a name and a price.",
    "People find you on Instagram, LinkedIn or a podcast, then ask the price in your DMs.",
    "You want one person to write it, design it and build it.",
  ],
  notFit: ["You haven’t sold your coaching to anyone yet. Build a free page first.", "You want ads run, or a big site with a shop."],

  faq: [
    {
      q: "How much does a website for a coach cost?",
      a: `With me, from ${money(BUILD.early)} for the first 5 clients, and ${money(BUILD.regular)} after that. That’s up to 5 pages and a sales page, with the copy written. You get your exact price on the call. Other designers publish prices from $995 to $15,000. [See what coaching websites cost](/blog/coaching-website-cost).`,
    },
    {
      q: "Do you write the words?",
      a: "Yes, every page. I write from your posts, your DMs and what your clients say, so it sounds like you.",
    },
    {
      q: "How long does it take?",
      a: DATES,
    },
    {
      q: "What will my website be built on?",
      a: "Framer, Kajabi or custom code, depending on how you sell. If your course already lives in Kajabi, Teachable or Skool, it stays there and I connect the site to it.",
    },
    {
      q: "Do I need a website if I have a Linktree or a Stan Store?",
      a: "Not if you sell small products and they sell fine. If you sell a program for $1,000 or more, people want to read before they pay, and a list of links can’t do that. [Compare the options](/blog/best-link-in-bio-for-coaches).",
    },
    {
      q: "Will people find it on Google and ChatGPT?",
      a: "I set it up so they can: clear titles, fast pages, and answers written the way people ask. Nobody can promise you a spot on page one, and a new site takes time.",
    },
    {
      q: "Can I see coaching websites you’ve built?",
      a: "You can see two on [the home page](/#work). They’re concepts, not client work, because 1655 is a new studio. That’s why the first 5 clients pay less.",
    },
  ],
};
