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
      "Someone taps your bio after a post about coaching and lands on nine links.",
      "You keep typing the same explanation of what’s included.",
      "A prospect has to message you just to find out the price.",
    ],
    result: "A reader can check your offer, see a sample and book or pay from the same page.",
    includes: [
      { title: "Your opening pitch", text: "I use the questions in your inbox to write a headline and a short explanation of who the offer helps." },
      { title: "The offer in full", text: "I lay out the price, timeline and what buyers take away, with answers to the objections you hear most." },
      { title: "A reason to trust you", text: "Show a sample lesson, a piece of your process or a client result you have permission to share." },
      { title: "One next step", text: "I connect a calendar, application or payment link to the button that fits the way you sell." },
      { title: "A phone check", text: "I open the page from your social profile and follow the steps through to confirmation." },
      { title: "An editable page", text: "You get a walkthrough of how to change your price, update a sample and point your profiles to the new page." },
    ],
    goodFit: [
      "You sell one main program or service.",
      "People already visit your profile after reading your posts.",
      "Your clearest sales pitch is sitting in your DMs.",
    ],
    notFit: ["You’re still deciding what to sell.", "You need a store with a large product catalog."],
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
      "Launch week is coming and your pitch still lives in a document.",
      "The price is clear, but buyers keep asking what the fee covers.",
      "The payment screen leaves people wondering whether they picked the right program.",
    ],
    result: "Someone can read the offer, choose the right option and get a clear confirmation on their phone.",
    includes: [
      { title: "A clear first screen", text: "I name the buyer, the change they want and what joining involves." },
      { title: "A look inside", text: "I turn your curriculum or process into a short walkthrough with a sample and practical answers." },
      { title: "A way to join", text: "I set up checkout or an application. If you offer installments, I show the total alongside each payment." },
      { title: "A place to wait", text: "For a scheduled launch, we can collect signups before enrollment opens and give readers a date to expect." },
      { title: "The first email", text: "Your confirmation tells buyers what they bought, how to start and where to ask for help." },
      { title: "A recorded test", text: "I run the agreed path on a phone and fix any broken step before you approve the site." },
    ],
    goodFit: [
      "You have a course, cohort or service with a price and a start date.",
      "You’ve heard the same buying questions several times.",
      "You need one link for posts, email and launch day.",
    ],
    notFit: ["You only need ads or someone to manage traffic.", "The offer and delivery dates are still up in the air."],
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
      "Subscribers grab your guide and never hear from you again.",
      "People ask for details while you’re busy with clients.",
      "New customers keep receiving emails asking them to buy.",
    ],
    result: "Subscribers get the next useful answer. Buyers get a welcome message and a way to start.",
    includes: [
      { title: "A useful signup", text: "We pick a resource tied to your offer and write a page that tells readers what they’ll receive." },
      { title: "Delivery on signup", text: "The first message delivers the resource and suggests one thing to try with it." },
      { title: "Three follow-ups", text: "One answers a common question, one shows the offer in use and one invites the reader to book or buy." },
      { title: "A change after purchase", text: "Where your tools support it, a purchase stops the sales messages and starts the welcome flow." },
      { title: "Your existing email tool", text: "I check what your current plan supports before we agree on the automation. We can include a ManyChat link for Instagram." },
      { title: "An inbox test", text: "I subscribe with a test address, check the timing and open each link on a phone." },
    ],
    goodFit: [
      "You have a useful sample, lesson or guide to share.",
      "Readers opt in, but you struggle to keep up with replies.",
      "You know what to offer a subscriber who wants more help.",
    ],
    notFit: ["You want cold outreach to a purchased list.", "You need an ongoing weekly newsletter writer."],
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
      "Someone pays on Friday and waits until Monday for an invite.",
      "Members can sign in but can’t find the first lesson.",
      "The links in your welcome email still point to the old platform.",
    ],
    result: "A new member can follow one email from the receipt to their first lesson or community introduction.",
    includes: [
      { title: "A clear starting point", text: "I organize the modules and community spaces around what a new member should do on day one." },
      { title: "The right access", text: "I connect your payment or enrollment tool to the agreed membership level." },
      { title: "A welcome email", text: "Members get the sign-in link, a first task and a contact for access questions." },
      { title: "A consistent look", text: "I carry the page’s colors, imagery and language into the member area where the platform allows." },
      { title: "A migration plan", text: "If you’re switching tools, we agree on what moves, who needs an invite and the migration cost before work begins." },
      { title: "A member walkthrough", text: "I test access as a new member, then show you how to invite someone, update a lesson and check permissions." },
    ],
    goodFit: [
      "Your course materials or community spaces are ready.",
      "You already know who gets access to what.",
      "You’re losing time handling sign-in and invitation requests.",
    ],
    notFit: ["You need someone to film the course.", "You want a custom learning app built from scratch."],
    platforms: ["Kajabi", "Skool", "Circle", "Teachable", "Thinkific", "Podia"],
    visual: "hub",
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;
