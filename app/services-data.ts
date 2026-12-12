// The four services. Each one has its own page at /services/<slug>, a row on the home page,
// an entry in the header's Services menu, the schema, llms.txt and the 1655 AI chat prompt.

export type Service = {
  slug: string;
  name: string;
  /** One line for menus and the home page rows. */
  short: string;
  /** Headline split into masked lines; the last one is pink. */
  headline: string[];
  lede: string;
  /** "Sound familiar?": the buyer's situation, in their words. */
  pain: string[];
  /** What the visitor ends up with, said once, plainly. */
  result: string;
  includes: { title: string; text: string }[];
  goodFit: string[];
  notFit: string[];
  platforms: string[];
  /** Which code-built illustration the page shows. */
  visual: "phone" | "salespage" | "emails" | "hub";
};

export const SERVICES: Service[] = [
  {
    slug: "home-base",
    name: "Bio link and offer copy",
    short: "Put your offer, price and booking link in one place.",
    headline: ["One link.", "One offer."],
    lede: "I turn your posts and buyer questions into a page that shows who the offer is for, what it costs and how to book or pay.",
    pain: [
      "“How much is it?” is the first DM you get, every single day.",
      "Your Linktree has nine buttons and your best offer is number six.",
      "Your camera roll is full of client wins nobody ever sees.",
    ],
    result: "Someone taps your bio link and lands on one page that answers their questions and lets them book or pay.",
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
    visual: "phone",
  },
  {
    slug: "sales-pages",
    name: "Sales and launch pages",
    short: "Take buyers from the details of your program to checkout.",
    headline: ["From interest", "to checkout."],
    lede: "I write and build a sales page for one program, connect checkout and test the whole purchase on a phone before you launch.",
    pain: [
      "You launch in three weeks and the sales page is still a Google Doc.",
      "People ask the same five questions before they pay, one DM at a time.",
      "Your checkout sits on a different site that looks nothing like you.",
    ],
    result: "One page that walks a buyer from “what is this?” to paid, with no DM in between.",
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
    visual: "salespage",
  },
  {
    slug: "emails",
    name: "Email follow-ups",
    short: "Bring interested readers back to your offer.",
    headline: ["Give readers", "a way back."],
    lede: "A reader signs up today. I write and schedule the emails that answer their questions and bring them back to your offer when they’re ready.",
    pain: [
      "People say “I’ll think about it” and you never hear from them again.",
      "You have an email list you haven’t written to in months.",
      "You paste the same link into the same reply twenty times a week.",
    ],
    result: "New followers join your list, hear from you on a schedule, and get the offer when they’re ready for it.",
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
    visual: "emails",
  },
  {
    slug: "platforms",
    name: "Course and community setup",
    short: "Give members access as soon as they pay.",
    headline: ["From payment", "to lesson one."],
    lede: "I connect your checkout, welcome email and course or community so new members can sign in and find their first step without asking for help.",
    pain: [
      "New members email you asking where to start.",
      "Payments, access and welcome emails live in tools that don’t talk to each other.",
      "You hate your platform, but moving feels like a month of work.",
    ],
    result: "Someone pays, gets in straight away, and knows exactly what to do first.",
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
    visual: "hub",
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;
