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
    tag: "Bio link",
    q: "Can someone find the offer you mentioned in your post with one tap from your bio?",
    fix: "Match the link to the post",
    problem: "The offer may be hard to find after someone leaves your post.",
    cost: "A reader who came for a specific program has to guess where to go.",
    steps: [
      "Read the invitation at the end of your latest post.",
      "Use the same offer name in your bio and on the page it opens.",
      "Tap through on your phone and remove any unnecessary stops.",
    ],
  },
  {
    tag: "Next step",
    q: "Is there one obvious button for someone who wants to take the next step?",
    fix: "Give the main action its own button",
    problem: "Several links may be competing for the same tap.",
    cost: "Someone ready to apply can end up on the newsletter or podcast instead.",
    steps: [
      "Choose the action that fits this offer, such as booking a call or reserving a seat.",
      "Name the action on the button and put it beside the offer.",
      "Move secondary links below the details or into the footer.",
    ],
  },
  {
    tag: "The promise",
    q: "Can a new reader tell who the offer helps and what they’ll be able to do?",
    fix: "Write the outcome in the first line",
    problem: "The headline may name a method without explaining what it helps someone do.",
    cost: "Readers have to work out whether the offer fits their situation.",
    steps: [
      "Pick one question a buyer asked before paying.",
      "Answer it in a headline. Try “Fit three strength sessions into your lunch breaks.”",
      "Show someone the first screen and ask who they think it’s for.",
    ],
  },
  {
    tag: "Price",
    q: "Can a buyer see the price or starting rate and what it covers?",
    fix: "Put the fee beside the offer",
    problem: "The price or the scope may only come up in a private conversation.",
    cost: "A buyer can’t check their budget before they book time with you.",
    steps: [
      "Name the offer and show its price or a realistic starting rate.",
      "List what the buyer gets and how long they have access.",
      "For installments, show each payment and the total.",
    ],
  },
  {
    tag: "Evidence",
    q: "Can a buyer inspect a sample, a walkthrough or a real client result?",
    fix: "Show a small piece of the work",
    problem: "A visitor may have to take the promise on trust.",
    cost: "They can read what’s included but can’t judge its quality yet.",
    steps: [
      "Choose a sample lesson, a redacted deliverable or a short demo.",
      "Place it beside the claim it supports and label examples clearly.",
      "Get permission before sharing any client material or results.",
    ],
  },
  {
    tag: "Booking",
    q: "Can someone book, apply or pay from their phone while you’re offline?",
    fix: "Test the button on a phone",
    problem: "The next step may depend on you sending a private link.",
    cost: "A buyer ready to act has to wait for a reply.",
    steps: [
      "Link the button to the exact calendar, application or checkout.",
      "Try it in a private browser on a phone.",
      "Complete a test booking or payment and open the confirmation email.",
    ],
  },
  {
    tag: "Follow-up",
    q: "Can interested readers opt in and get a useful email if they need more time?",
    fix: "Offer a useful way to stay in touch",
    problem: "A reader who needs time may leave without a way back.",
    cost: "They have to remember your name and find the original post again.",
    steps: [
      "Offer a sample or checklist related to the paid offer.",
      "Explain what subscribers will receive and ask for permission to email them.",
      "Send the resource, then answer a common question and link back to the offer.",
    ],
  },
  {
    tag: "Readability",
    q: "On a phone, can you read the price, see the examples and tap the button without zooming?",
    fix: "Make the page easier to scan",
    problem: "The most useful details may be hard to read on a small screen.",
    cost: "Buyers can miss a deadline, a price or the action you want them to take.",
    steps: [
      "Turn long paragraphs into short answers with clear headings.",
      "Leave enough room around links to tap one at a time.",
      "Check that popups and chat buttons leave the main action visible.",
    ],
  },
];

export function verdict(score: number) {
  if (score === STEPS.length)
    return { title: "All eight checks passed.", sub: "Ask someone new to try the whole process on their phone." };
  if (score >= 6) return { title: "A few details to check.", sub: "Test the items below before your next post." };
  if (score >= 3)
    return { title: "Start with the first gap.", sub: "Make one change, then follow the link again as a buyer." };
  return {
    title: "Start with the offer and the button.",
    sub: "Give a reader one clear way to book or buy. Then work through the remaining checks.",
  };
}
