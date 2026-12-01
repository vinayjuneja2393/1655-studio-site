// The four services. Each one has its own page at /services/<slug>, a row on the home page,
// and an entry in the header's Services menu, the schema and llms.txt.

export type Service = {
  slug: string;
  name: string;
  short: string;
  /** One line for the page hero. */
  lede: string;
  /** Headline split into masked lines; the last one is pink. */
  headline: string[];
  goodFit: string[];
  notFit: string[];
  includes: { title: string; text: string }[];
  platforms: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "home-base",
    name: "Home base + offer copy",
    short: "The page your bio link points to, with your offer written for you.",
    headline: ["One link.", "One page.", "Sells."],
    lede: "Your Linktree, Stan or Gumroad link becomes a real page: who you help, what you sell, what it costs and why it works. I write it, design it and build it.",
    goodFit: [
      "You sell a named offer, and most sales still start in your DMs.",
      "Your bio link goes to a list of links, or a page that doesn’t show a price.",
      "You have proof (client wins, screenshots, results) and nowhere to put it.",
    ],
    notFit: [
      "You’re still working out what you sell or who it’s for.",
      "You want a ten-page site with a blog, a shop and a podcast archive.",
    ],
    includes: [
      { title: "Your offer, written", text: "Headline, promise, who it’s for and who it isn’t, built from your posts and your clients’ words." },
      { title: "A home base, designed", text: "About, proof, each offer with its price or range, and one clear next step." },
      { title: "Built and launched", text: "Fast on phones, set up for search and AI answers, with your bio link pointed at it." },
      { title: "Booking or checkout", text: "Cal.com, Calendly or a Stripe button, so the next step happens on the page." },
      { title: "Yours to edit", text: "A short video on changing words and images yourself, so you never wait on me." },
      { title: "A brand, if you need one", text: "No logo or colours yet? A simple brand system comes with the page." },
    ],
    platforms: ["Framer", "Kajabi", "Custom code", "Cal.com", "Stripe"],
  },
  {
    slug: "sales-pages",
    name: "Sales & launch pages",
    short: "A long page for your program, course or cohort, with checkout built in.",
    headline: ["The page", "that takes", "the money."],
    lede: "One page for one offer: the problem, your method, what’s inside, proof, price and the questions people ask before they pay. Then a checkout that works the first time.",
    goodFit: [
      "You have a program, course, cohort or community with a price on it.",
      "You’re launching, or relaunching, and need the page before the date.",
      "People ask the same five questions in your DMs before they buy.",
    ],
    notFit: [
      "The offer doesn’t exist yet and needs designing from scratch.",
      "You need ads or a launch strategy run for you.",
    ],
    includes: [
      { title: "Sales copy", text: "Problem, method, what’s inside, proof, price, FAQ and a guarantee only if you offer one." },
      { title: "Page design and build", text: "On your site or inside Kajabi, Podia, Teachable or Thinkific, whichever you sell on." },
      { title: "Checkout", text: "Stripe, Kajabi checkout or Razorpay, with payment plans if your platform supports them." },
      { title: "Waitlist page", text: "For launches: a page that collects names before the cart opens." },
      { title: "Thank-you page", text: "What happens next, so new buyers don’t email you asking." },
      { title: "Tested end to end", text: "Real test purchases before launch, on a phone, the way your buyers will do it." },
    ],
    platforms: ["Framer", "Kajabi", "Podia", "Teachable", "Thinkific", "Stripe", "Razorpay"],
  },
  {
    slug: "emails",
    name: "Emails & funnels",
    short: "A freebie, welcome emails and follow-ups that sell while you’re offline.",
    headline: ["Not ready", "today isn’t", "a no."],
    lede: "Most people who see your offer won’t buy that day. A freebie, a welcome series and a few follow-ups keep the conversation going without you typing every message.",
    goodFit: [
      "People like your content but drift off between seeing the offer and buying.",
      "You have a list you never email, or no list at all.",
      "You answer the same DMs by hand and want the common ones handled.",
    ],
    notFit: [
      "You want a weekly newsletter written for you forever.",
      "You want cold email or bought lists.",
    ],
    includes: [
      { title: "A freebie that fits the offer", text: "A checklist, guide or quiz that leads to what you sell, with its own sign-up page." },
      { title: "Welcome series", text: "The first emails new subscribers get: who you are, what you believe, what you sell." },
      { title: "Sales sequence", text: "A short run of emails that makes the case for your offer and handles the doubts." },
      { title: "Follow-ups", text: "For people who started checkout or booked a call and went quiet." },
      { title: "DM keywords", text: "Comment-to-DM flows in ManyChat that send the right link, if you sell from Instagram." },
      { title: "Set up in your tool", text: "Kit, Beehiiv or Substack. Whatever you already use, so nothing moves." },
    ],
    platforms: ["Kit", "Beehiiv", "Substack", "ManyChat"],
  },
  {
    slug: "platforms",
    name: "Platform setup",
    short: "Kajabi, Skool or Circle set up properly and connected to everything else.",
    headline: ["Your course", "has a home.", "Finally."],
    lede: "Your course or community, set up so buying, joining and starting all happen without you. Connected to your site and your emails, or moved over from the platform that isn’t working.",
    goodFit: [
      "You’re launching a course or community and the platform is the blocker.",
      "You’re on a platform that fights you and want to move.",
      "Your checkout, emails and community don’t talk to each other.",
    ],
    notFit: [
      "You need the course lessons themselves written or filmed. You bring the content.",
      "You need a custom app built from scratch.",
    ],
    includes: [
      { title: "Structure", text: "Your course, community or membership laid out the way members will actually move through it." },
      { title: "Checkout and access", text: "Payment, then instant access, with the right emails on the way in." },
      { title: "Onboarding", text: "What a new member sees first, so they start instead of wondering where to click." },
      { title: "Connected", text: "Linked to your home base, sales page and email list, tested end to end." },
      { title: "Migration", text: "Moving from Teachable, Thinkific, Podia or a Facebook group, members included." },
      { title: "Handover", text: "A walkthrough video, so you can run it day to day yourself." },
    ],
    platforms: ["Kajabi", "Skool", "Circle", "Teachable", "Thinkific", "Podia"],
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;
