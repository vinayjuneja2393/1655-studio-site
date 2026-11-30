export type Answer = "yes" | "no" | "unsure";

export type Step = {
  /** Short name used on the ruler and in "what's working". */
  tag: string;
  q: string;
  /** The fix, phrased as an action. */
  fix: string;
  problem: string;
  cost: string;
  steps: string[];
};

// Ordered along the buyer's path: post → bio link → page → offer → proof → checkout → follow-up → feel.
export const STEPS: Step[] = [
  {
    tag: "Your link",
    q: "Does your bio link go to a page you own, not a Linktree, Stan or “DM me”?",
    fix: "Send your bio link to a page you own",
    problem:
      "Your bio link opens a link menu or a DM, so the first thing a buyer sees after the tap isn’t your offer.",
    cost: "You don’t control the message, the proof or the next step at the moment someone is most interested.",
    steps: [
      "Set up a one-page home base on your own domain.",
      "Lead with your main offer, not a list of everything you do.",
      "Point every bio link at it: Instagram, X, TikTok, YouTube.",
    ],
  },
  {
    tag: "One next step",
    q: "Does that page push one main next step, not a menu of six links?",
    fix: "Give the page one main next step",
    problem: "Visitors land on several equal links: a free guide, the podcast, YouTube, coaching, merch.",
    cost: "Every extra option splits attention, and people who can’t decide quickly tend to leave.",
    steps: [
      "Pick the one action that makes you money right now.",
      "Make it the biggest button, near the top, and repeat it at the end.",
      "Move everything else to a small line lower down.",
    ],
  },
  {
    tag: "Clear promise",
    q: "Would a stranger get who you help, and the result they’ll get, within five seconds?",
    fix: "Say who it’s for and what changes, up front",
    problem: "The first screen talks about you or your method, not about the buyer and their result.",
    cost: "People arriving from a post don’t know you yet. If they can’t see themselves in five seconds, they go back to scrolling.",
    steps: [
      "Write one headline in this shape: “I help [who] get [result] without [pain].”",
      "Add one line on how it works and how long it takes.",
      "Show the first screen to a friend for five seconds, then ask what you do.",
    ],
  },
  {
    tag: "Offer and price",
    q: "Does your main offer have a name and a price people can see, even “from $X”?",
    fix: "Name your offer and show the price",
    problem: "The offer has no name, and the price only comes out in DMs or on a call.",
    cost: "Quiet buyers, the ones who would pay but won’t message you, leave without asking.",
    steps: [
      "Give the offer a name people can repeat, like “The 12-Week Strength Reset”.",
      "Show the price or a starting point: “from $1,500” is enough.",
      "List what’s included in plain bullets: sessions, length, access.",
    ],
  },
  {
    tag: "Proof",
    q: "Is a real client result, with a number, a name or a face, visible before the first button?",
    fix: "Put real proof before the first button",
    problem: "Results are missing, vague, or buried at the bottom of the page.",
    cost: "At $1K to $5K, buyers need to believe it worked for someone like them before they click.",
    steps: [
      "Pick your two or three strongest results with a number, a name and a photo.",
      "Put one right under the headline, before the first button.",
      "Use screenshots of real messages, with permission.",
    ],
  },
  {
    tag: "Buy without you",
    q: "Can someone buy or book without waiting for you to reply?",
    fix: "Let people buy or book without waiting for you",
    problem: "The only way in is “DM me” or “apply and I’ll get back to you”.",
    cost: "Interest cools by the hour. Anyone who comes back late at night, or doesn’t hear back fast, is gone.",
    steps: [
      "Add a checkout link (Stripe, Kajabi, Skool) or a booking calendar (Cal.com, Calendly).",
      "If you need to qualify people, use a short form that books the call straight away.",
      "Keep DMs as an extra door, not the only one.",
    ],
  },
  {
    tag: "Follow-up",
    q: "If they’re not ready today, do you catch their email and follow up automatically?",
    fix: "Catch the “not yet” buyers by email",
    problem: "There’s no email signup, or people who sign up hear nothing after the first message.",
    cost: "Most people aren’t ready the first time they find you. Without follow-up, “maybe later” turns into never.",
    steps: [
      "Offer one useful free thing tied to your paid offer: a guide, checklist or short training.",
      "Send three to five automatic emails over two weeks that end with your offer.",
      "Use the email tool you already have: Kit, Beehiiv or Substack.",
    ],
  },
  {
    tag: "Looks the price",
    q: "If you doubled your price tomorrow, would your page still look worth it?",
    fix: "Make the page look like it costs what you charge",
    problem: "Template layouts, mixed fonts, blurry photos or a link-in-bio look.",
    cost: "Buyers judge the offer by the page. If the page looks cheap, the price feels high.",
    steps: [
      "Use one or two fonts, plenty of space and a single accent colour.",
      "Use sharp, recent photos of you, not stock.",
      "Cut anything that doesn’t help someone decide.",
    ],
  },
];

export function verdict(score: number) {
  if (score === STEPS.length)
    return { title: "Your path from post to payment is in great shape.", sub: "Most creators can’t say that." };
  if (score >= 6) return { title: "You’re close.", sub: "A couple of fixes and the path is tight." };
  if (score >= 3)
    return { title: "Your content is working. The path after it is losing buyers.", sub: "Start with the first fix below." };
  return {
    title: "Your content is doing the selling. Your page isn’t backing it up yet.",
    sub: "The good news: every fix below is a one-time job.",
  };
}
