import { CARE, CREDIT, DRAFT, PLANS_SUMMARY, money } from "./home-data";

// Shared by the home page, FAQ schema, chat and public text exports.
export const FAQ = [
  {
    q: "Can we start with just the copy?",
    a: `Yes. Start with the ${money(DRAFT.price)} ${DRAFT.name}. ${DRAFT.text} ${CREDIT} You can also use the draft yourself and stop there.`,
  },
  {
    q: "What do you test before the final payment?",
    a: "I record a test on a phone, starting at your bio and ending with the confirmation email. You see the whole purchase or application. I fix failed steps for free before you pay the balance. Sales depend on your offer, traffic and audience.",
  },
  {
    q: "What does it cost and when do I pay?",
    a: `${PLANS_SUMMARY} Prices are in USD. First Draft is paid upfront by payment link. Builds are paid by bank transfer, or UPI in India. You pay your software providers directly.`,
  },
  {
    q: "What’s the difference between the free call and First Draft?",
    a: `${DRAFT.vsFree} Book a call and I’ll send the video within 24 hours of booking. To order First Draft, send the short form. I’ll review your page and reply with a payment link if it’s a fit. No call required.`,
  },
  {
    q: "Is my offer ready for this?",
    a: "If people already pay for your coaching, course, community or service and you keep explaining the offer by hand, we should talk. Most offers I design for cost $1,000–$5,000. If you’re testing a new idea, try selling it directly first.",
  },
  {
    q: "Which build fits my offer?",
    a: "Pick Debut if you need a clear page and a working checkout or application. Choose Main Stage if you also need to collect leads, follow up by email and welcome members. Choose Headliner for several offers and six months of content after launch.",
  },
  {
    q: "What do you need from me?",
    a: "Send me your price, a few posts, a sample of the work and questions buyers ask. I’ll write the copy and send it for review. A sample lesson or walkthrough works well if you have no testimonials yet.",
  },
  {
    q: "Can I keep my current tools?",
    a: "Usually you can keep your existing setup. I can connect Stripe or a booking form, use your email platform and connect a course or community on Kajabi, Skool or Teachable. We agree on the exact tools before you pay.",
  },
  {
    q: "When could I launch?",
    a: "Allow 2–3 weeks for Debut, 3–4 for Main Stage or 4–6 for Headliner, assuming you share materials and feedback on time. We agree on dates and scope in writing before you pay.",
  },
  {
    q: "Can I edit the site myself?",
    a: `Yes. You own the content, design and domain. I record a handoff video so you can edit the site yourself. Debut and Main Stage include one month of Care. Headliner includes three. After that it’s optional at ${money(CARE.price)} a month. ${CARE.text}`,
  },
  {
    q: "Who builds the site?",
    a: "I’m Vinay Juneja. I take one build at a time and work directly with you from India. If your project calls for a specialist, I’ll introduce them before they join.",
  },
  {
    q: "How do we agree on the scope?",
    a: "Before payment, we sign off on the deliverables, price, dates and the mobile test for final approval. I’ll quote any extra work separately before I start it.",
  },
];
