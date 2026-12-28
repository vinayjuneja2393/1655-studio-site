// The service pages at /services/<slug>, also used by the schema, llms.txt and the chat prompt.
// What the menu and the services lists show is OFFERS, at the bottom: the two plans, the Sprint and three extras.

import { BUILD, DATES, FROM, GROW, PLANS, SPRINT, SPRINT_ROW, addonRow, buildRow, from, growRow, money, tick } from "./home-data";
import type { SceneKind } from "./scenes";

export type Service = {
  slug: string;
  name: string;
  /** Page title for search and AI answers, in the words buyers type. */
  seoTitle: string;
  seoDescription: string;
  /** What the page is, in the words people search. Sits above the headline, inside the h1. */
  topic: string;
  /** One line for menus and the home page rows. */
  short: string;
  /** Headline split into masked lines; the last one is pink. */
  headline: string[];
  lede: string;
  /** "Sound familiar?": the buyer's situation, in their words. */
  pain: string[];
  /** What the visitor ends up with, said once, plainly. */
  result: string;
  /** The question the "what you get" list answers, in the words people search. */
  includesTitle: string;
  includes: { title: string; text: string }[];
  goodFit: string[];
  notFit: string[];
  platforms: string[];
  /** What it costs: rows for the price table, in the order of PRICE_HEAD. */
  cost: { title: string; rows: string[][] };
  /** Questions buyers ask about this service. Answers can hold [links](/path). */
  faq?: { q: string; a: string }[];
  /** Which moving drawing the page shows. */
  visual: SceneKind;
};

export const SERVICES: Service[] = [
  {
    slug: "home-base",
    name: "Bio link pages",
    topic: "Bio link pages for coaches and creators",
    seoTitle: "Bio link pages for coaches and creators",
    seoDescription:
      `A bio link page to replace your Linktree, written and built for you. Buyers see your offer, price and proof, then book or pay. ${FROM}.`,
    short: "One page your bio link opens: your offer, price and proof, written for you.",
    headline: ["Ditch the", "link list."],
    lede: "I write and build bio link pages for coaches, creators and consultants. Right now yours opens a list of buttons, and buyers have to guess which one is for them. I replace it with one page that says who you help, what you sell, what it costs and how to start. I write every word of it.",
    pain: [
      "“How much is it?” is the first DM you get, every single day.",
      "Your Linktree has nine buttons and your best offer is number six.",
      "Your camera roll is full of client wins nobody ever sees.",
    ],
    result: "Someone taps your bio link and lands on one page that answers their questions and lets them book or pay.",
    includesTitle: "What goes on a bio link page?",
    includes: [
      { title: "Your offer, in plain words", text: "I turn your posts, DMs and client wins into a headline, a promise and a clear “this is for you if”." },
      { title: "One page, built to sell", text: "Who you help, each offer with its price or range, proof up top, and one button. Nothing to hunt for." },
      { title: "A button that does something", text: "Book a call through Cal.com or Calendly, or pay through Stripe, right there on the page." },
      { title: "Fast on a phone", text: "That’s where your followers open it. Set up for Google and AI search as well." },
      { title: "Your bio link, swapped", text: "On launch day I point your Instagram, X and YouTube links at the new page." },
      { title: "A brand, if you need one", text: "No logo or colours yet? You get a simple brand system with the page." },
    ],
    goodFit: [
      "You sell a named offer: a program, course or coaching package.",
      "Most of your sales start with someone sending you a DM.",
      "You have proof (results, screenshots, kind words) and nowhere to put it.",
    ],
    notFit: ["You’re still figuring out what to sell.", "You want a big site with a blog, a shop and a podcast archive."],
    platforms: ["Framer", "Kajabi", "Custom code", "Cal.com", "Stripe"],
    cost: {
      title: "What does a bio link page cost?",
      rows: [
        buildRow("The page your bio link opens, as part of a site of up to 5 pages, with booking or payment set up and every word written."),
        SPRINT_ROW,
      ],
    },
    faq: [
      {
        q: "What should I put on my link in bio page?",
        a: "Who you help, the name of your offer, the price or a range, a kind word from a client or two, and one button to book or pay. Your podcast, freebie and other links go underneath.",
      },
      {
        q: "Is it better than Linktree or Stan Store?",
        a: "It is if you sell a program people ask about before they pay. If you have nothing to sell yet, free Linktree is fine. If you sell small products, a Stan Store does the job. [Compare the options](/blog/best-link-in-bio-for-coaches).",
      },
      {
        q: "Can I keep my Stan Store?",
        a: "Yes. Your program goes at the top of the new page, and a link further down goes to your store. Your small products keep selling there.",
      },
      {
        q: "Will it be on my own domain?",
        a: "Yes, on a domain you own. You own the words and the design too, and you get a short video on editing the page yourself.",
      },
      {
        q: "Do I have to write anything?",
        a: "No. I write it from your posts, your DMs and what your clients say. You get a doc to comment on, not a blank form to fill in.",
      },
      {
        q: "What if I haven’t sold anything yet?",
        a: "Then it’s too early to pay me. Put up a free page, sell to a few people in your DMs, and write down what they ask before they pay. Come back when you know.",
      },
    ],
    visual: "bio",
  },
  {
    slug: "sales-pages",
    name: "Sales & launch pages",
    topic: "Sales pages for coaches and consultants",
    seoTitle: "Sales pages for coaches and consultants",
    seoDescription: `Sales page copy, design and checkout for coaching programs, courses and cohorts, done by one person. ${FROM}.`,
    short: "A long page for one program or launch, with checkout built in.",
    headline: ["The page", "that takes", "the money."],
    lede: "I write, design and build sales pages for coaches, consultants and course creators. You get one long page for one offer. It answers every question people DM you before they buy, shows the price, and ends at a checkout that works the first time someone taps it.",
    pain: [
      "You launch in three weeks and the sales page is still a Google Doc.",
      "People ask the same five questions before they pay, one DM at a time.",
      "Your checkout sits on a different site that looks nothing like you.",
    ],
    result: "One page that walks a buyer from “what is this?” to paid, with no DM in between.",
    includesTitle: "What’s in a sales page?",
    includes: [
      { title: "Sales copy", text: "Problem, your method, what’s inside, proof, price and FAQ, written the way your buyers talk." },
      { title: "Design and build", text: "On your own site, or inside Kajabi, Podia, Teachable or Thinkific." },
      { title: "Checkout", text: "Stripe, Kajabi checkout or Razorpay, with payment plans if your platform supports them." },
      { title: "Waitlist page", text: "For launches: collect names before the cart opens, then email those people first." },
      { title: "Thank-you page", text: "Tells new buyers exactly what happens next, so they don’t email you to ask." },
      { title: "Tested on a phone", text: "I make real test purchases before launch, the way your buyers will." },
    ],
    goodFit: [
      "You have a program, course, cohort or community with a price on it.",
      "You have a launch date, or you want one.",
      "You answer the same questions in your DMs before every sale.",
    ],
    notFit: ["The offer doesn’t exist yet.", "You need ads run or a launch managed for you."],
    platforms: ["Framer", "Kajabi", "Podia", "Teachable", "Thinkific", "Stripe", "Razorpay"],
    cost: {
      title: "What does a sales page cost?",
      rows: [
        buildRow("One sales page with booking or payment set up, the copy, and a site of up to 5 pages around it."),
        growRow("2 sales or landing pages, up to 3 onboarding or waitlist pages, and a site of up to 12 pages."),
      ],
    },
    faq: [
      {
        q: "How much does a sales page for a coaching program cost?",
        a: `With me, from ${money(BUILD.price)}. That covers the sales page, the copy, booking or payment, and a site of up to 5 pages. You get your exact price on the call. [See what others charge](/blog/how-much-does-a-sales-page-cost).`,
      },
      {
        q: "How long does it take?",
        a: DATES,
      },
      {
        q: "Do you write the copy too?",
        a: "Yes, all of it. I write it from what you already have: your posts, your DMs, client messages and results.",
      },
      {
        q: "Do you work with coaches in the US?",
        a: "Yes. I work from India with clients mostly in the US, on calls booked in your time zone. Prices are in US dollars.",
      },
      {
        q: "Who owns the page when it’s done?",
        a: "You do. You own the words, the design and the domain, and you get a short video on editing it yourself.",
      },
      {
        q: "Can you build it inside Kajabi?",
        a: "Yes. I can build it in Kajabi, Podia, Teachable or Thinkific, or on your own site. You don’t have to move platforms.",
      },
    ],
    visual: "sales",
  },
  {
    slug: "emails",
    name: "Emails & funnels",
    topic: "Welcome emails and sales funnels for coaches",
    seoTitle: "Welcome emails and sales funnels for coaches",
    seoDescription:
      "A freebie, welcome emails, a sales sequence and follow-ups, written and set up in Kit, Beehiiv or Substack. For coaches, creators and consultants.",
    short: "A freebie, welcome emails and follow-ups that sell while you’re offline.",
    headline: ["Follow up", "while you", "sleep."],
    lede: "I write and set up email funnels for coaches, creators and consultants. Most people who see your offer won’t buy that day. A free download, a welcome series and a few well-timed follow-ups keep talking to them, so the sale can happen next week without you typing a word.",
    pain: [
      "People say “I’ll think about it” and you never hear from them again.",
      "You have an email list you haven’t written to in months.",
      "You paste the same link into the same reply twenty times a week.",
    ],
    result: "New followers join your list, hear from you on a schedule, and get the offer when they’re ready for it.",
    includesTitle: "What’s in an email funnel?",
    includes: [
      { title: "A freebie people want", text: "A checklist, guide or quiz that leads straight to what you sell, with its own sign-up page." },
      { title: "Welcome emails", text: "The first few emails a new subscriber gets: who you are, what you believe, what you sell." },
      { title: "A sales sequence", text: "A short run of emails that makes the case for your offer and answers the doubts." },
      { title: "Follow-ups", text: "For people who start checkout or book a call, then go quiet." },
      { title: "DM keywords", text: "Someone comments a word, they get the link in their DMs. Set up in ManyChat if you sell on Instagram." },
      { title: "In the tool you already use", text: "Kit, Beehiiv or Substack. Nothing to move." },
    ],
    goodFit: [
      "People like your content but drift off before they buy.",
      "You have a list you never email, or no list at all.",
      "You answer the same DMs by hand every day.",
    ],
    notFit: ["You want a weekly newsletter written for you, forever.", "You want cold email or bought lists."],
    platforms: ["Kit", "Beehiiv", "Substack", "ManyChat"],
    cost: {
      title: "What does an email funnel cost?",
      rows: [
        addonRow(BUILD, "contract", " Need the freebie, sales sequence or DM keywords too? Tell me on the call and I’ll price those with it."),
        growRow("2 newsletters and up to 5 emails, designed and set up, along with 15–20 blogs."),
      ],
    },
    faq: [
      {
        q: "What is an email funnel?",
        a: "A few emails that go out on their own after someone joins your list. They download your freebie, hear from you over the next week or so, and get your offer once they know you a bit. [See the whole path, from post to paid](/blog/sales-funnel-for-coaches).",
      },
      {
        q: "How many emails should a welcome sequence have?",
        a: "I start with four over a week: a welcome, your story, the offer and a last call. If your program costs more and people take longer to decide, a few extra help.",
      },
      {
        q: "Do I need a big email list first?",
        a: "No, but you do need people tapping your bio link, because that’s where sign-ups come from. If nobody is visiting yet, fix that first and come back for the emails.",
      },
      {
        q: "Who writes the emails?",
        a: "I do, from your posts and the way you talk. You get a doc to comment on before anything goes out.",
      },
      {
        q: "Do I have to change my email tool?",
        a: "No. I set it up in Kit, Beehiiv or Substack, whichever you already use.",
      },
      {
        q: "Are funnels outdated?",
        a: "The long ones with five upsells feel that way. Someone signing up, getting a few useful emails and then a clear offer doesn’t. It’s how you stay in touch with people who weren’t ready on day one.",
      },
    ],
    visual: "emails",
  },
  {
    slug: "platforms",
    name: "Platform setup",
    topic: "Kajabi, Skool and Circle setup for coaches",
    seoTitle: "Kajabi, Skool and Circle setup for coaches",
    seoDescription:
      "Your course or community set up in Kajabi, Skool, Circle, Teachable, Thinkific or Podia, so members can pay, join and start without emailing you for help.",
    short: "Kajabi, Skool or Circle set up so members can pay, join and start.",
    headline: ["Buy. Join.", "Start."],
    lede: "I set up courses and communities for coaches and creators, so people can pay, get in and start without emailing you for help. I connect yours to your page and your emails, or move it over from the platform that keeps fighting you.",
    pain: [
      "New members email you asking where to start.",
      "Payments, access and welcome emails live in tools that don’t talk to each other.",
      "You hate your platform, but moving feels like a month of work.",
    ],
    result: "Someone pays, gets in straight away, and knows exactly what to do first.",
    includesTitle: "What does setup include?",
    includes: [
      { title: "A layout that makes sense", text: "Modules, lessons or community spaces in the order members move through them." },
      { title: "Pay, then straight in", text: "Checkout gives instant access, with the right emails on the way in." },
      { title: "A first day that works", text: "What new members see first, so they start instead of looking for the start." },
      { title: "Connected", text: "Linked to your page, your sales page and your email list, and tested end to end." },
      { title: "Moved over", text: "From Teachable, Thinkific, Podia or a Facebook group, with your members invited across." },
      { title: "Handed over", text: "A walkthrough video, so you can run it day to day yourself." },
    ],
    goodFit: [
      "You’re launching a course or community and the tech is what’s stopping you.",
      "You’re on a platform that fights you and you want out.",
      "Your checkout, emails and community don’t talk to each other.",
    ],
    notFit: ["You need the lessons written or filmed. You bring the content.", "You need a custom app built from scratch."],
    platforms: ["Kajabi", "Skool", "Circle", "Teachable", "Thinkific", "Podia"],
    cost: {
      title: "What does Kajabi or Skool setup cost?",
      rows: [
        addonRow(BUILD, "platform", " Connected to your site and tested."),
        addonRow(GROW, "platform"),
        addonRow(GROW, "apps"),
      ],
    },
    faq: [
      {
        q: "Is Kajabi or Skool better for coaches?",
        a: "Skool, if people pay you for the community. Kajabi, if you sell a course or program and want the site, emails and checkout in one place. [See what each one costs](/blog/kajabi-vs-skool).",
      },
      {
        q: "What do I pay the platform itself?",
        a: "That’s separate, and you pay them directly. Skool is $9 or $99 a month plus a fee on each payment. Kajabi starts at $179 a month. I checked both on December 22, 2026.",
      },
      {
        q: "I’m on Circle, Thinkific or Podia. Do you set those up too?",
        a: "Yes. All three count for platform setup. You can add 1 platform to Build, or up to 3 to Grow.",
      },
      {
        q: "Can you move my course from another platform?",
        a: "Yes, from Teachable, Thinkific, Podia or a Facebook group. Your members get invited across to the new place.",
      },
      {
        q: "Do you make the lessons?",
        a: "No. You bring the videos and worksheets. I set up the order, the checkout, the access and what new members see first.",
      },
      {
        q: "Do I still need a website?",
        a: "With Kajabi, not always, because it comes with one. With Skool, yes, if your program costs enough that people want to read about it before they pay. [See websites for coaches](/websites-for-coaches).",
      },
    ],
    visual: "platforms",
  },
  {
    slug: "website-migration",
    name: "Website migration",
    topic: "Website migration, done for you",
    seoTitle: "Website migration to Framer, done for you",
    seoDescription: `Your site moved from Squarespace, Wix, WordPress, Linktree or Stan, with your domain kept and your old links still working. ${FROM}.`,
    short: "Your site in a better home, with your address and old links still working.",
    headline: ["New home.", "Same address."],
    lede: "I move websites for coaches, creators and consultants, from Squarespace, Wix, WordPress, Linktree or Stan. I’d usually pick Framer as the new home, because you can edit your own pages there. You keep your domain, your words and your posts, and every old link still leads somewhere useful.",
    pain: [
      "You pay every month for a site you’re scared to touch.",
      "Changing one line means finding the right plugin, or the person who built it.",
      "You’d like to leave, but you’re worried Google will forget you.",
    ],
    result: "Your site lives somewhere you can edit yourself, at the same address, and every old link opens the right page.",
    includesTitle: "What’s included in a move?",
    includes: [
      { title: "A list of every page", text: "Each address on the old site, how many people it gets, and where it will go." },
      { title: "The words, gone over", text: "I bring your copy across and rewrite what isn’t working. Nothing gets pasted in blind." },
      { title: "The pages, rebuilt", text: "Wix and Squarespace designs can’t be copied out, so I build them again. That’s your chance to fix them too." },
      { title: "Old links, redirected", text: "Each old address sends people to the page that replaced it, the way Google asks for it." },
      { title: "Domain and email, safe", text: "I note every setting before I point your domain at the new site, and leave your email alone." },
      { title: "Checked after launch", text: "I test the redirects, send Google the new sitemap and look for broken links while your support lasts." },
    ],
    goodFit: [
      "Your site is mostly pages and a blog.",
      "People already find you on Google and you don’t want to lose that.",
      "You want to change your own words without calling anyone.",
    ],
    notFit: ["You run a big online shop. Stay on a shop platform.", "You need logins or custom software moved."],
    platforms: ["Framer", "Webflow", "Astro", "Kajabi"],
    cost: {
      title: "What does a website migration cost?",
      rows: [
        buildRow("Up to 5 pages moved and rebuilt, every word gone over, redirects set up, and booking or payment connected."),
        growRow("Up to 12 pages, for a bigger site, plus 15–20 new blogs over the 4 months after the move."),
      ],
    },
    faq: [
      {
        q: "Will I lose my place on Google?",
        a: "Nobody can promise you won’t see a dip. Google says to expect some movement while it reads the site again, and that a small or medium site takes a few weeks. It also says proper redirects don’t cost you the value of your old links. [Read Google’s advice](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).",
      },
      {
        q: "Will my site go offline?",
        a: "No. I build the new one in private while the old one keeps working. On moving day I point your domain at it, and visitors switch over through the day.",
      },
      {
        q: "Will my email stop working?",
        a: "It shouldn’t. Email has its own settings on your domain. I write them all down first, change only what the website needs, and test your email the same day.",
      },
      {
        q: "I have a lot of blog posts. Can they come too?",
        a: "Yes. From WordPress and Squarespace they can be exported and imported. Wix has no blog export, so they’re copied by hand. Tell me how many you have on the call and I’ll price it before you pay anything.",
      },
      {
        q: "Does it have to be Framer?",
        a: "No. I also build in Webflow, Astro and Kajabi. I pick the one you’ll find easiest to run, and tell you why.",
      },
      {
        q: "Can I do it myself?",
        a: "Yes, and I wrote the steps down. [Linktree or Stan to a website](/guides/linktree-or-stan-to-website), [Squarespace or Wix to Framer](/guides/squarespace-or-wix-to-framer) and [WordPress to Framer](/guides/wordpress-to-framer).",
      },
      { q: "How long does it take?", a: DATES },
    ],
    visual: "move",
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;

export type Offer = { name: string; short: string; href: string; price?: string; points: string[] };

/** The two plans and the Sprint. All three live in the pricing section. */
export const MAIN_OFFERS: Offer[] = [
  ...PLANS.map((p) => ({
    name: p.name,
    short: p.short,
    href: `/#${p.name.toLowerCase()}`,
    price: from(p),
    points: p.get.slice(0, 4).map((x) => x.what),
  })),
  { name: SPRINT.name, short: SPRINT.short, href: "/#sprint", price: money(SPRINT.price), points: SPRINT.get.map(tick) },
];

/** What else 1655 does, next to the website. The bio link page keeps its own page but isn't sold on its own here. */
export const EXTRA_OFFERS: Offer[] = SERVICES.filter((sv) => sv.slug !== "home-base").map((sv) => ({
  name: sv.name,
  short: sv.short,
  href: serviceHref(sv.slug),
  points: sv.includes.slice(0, 4).map((x) => x.title),
}));

export const OFFERS = [...MAIN_OFFERS, ...EXTRA_OFFERS];
