import { CARE, CREDIT, DRAFT, PLANS_SUMMARY, money } from "./home-data";

// Shared by the home page, FAQ schema, chat and public text exports.
export const FAQ = [
  {
    q: "Can I see your work on my offer before I commit?",
    a: `Yes. Start with the ${money(DRAFT.price)} ${DRAFT.name}. ${DRAFT.text} ${CREDIT} You can also use the draft yourself and stop there.`,
  },
  {
    q: "What if the checkout doesn’t work?",
    a: "You’ll see a recorded mobile test of the agreed purchase or application, right through to the confirmation email. If any step fails, I fix it at no extra charge before the final payment. I can verify that the buying process works. Your sales still depend on the offer, audience and traffic.",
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
    q: "Who is 1655 Studio for?",
    a: "Creators, coaches and consultants already selling a program, course, community or service. A typical offer costs $1,000–$5,000. If you’re still figuring out what to sell, start by selling it directly to a few people first.",
  },
  {
    q: "Which build fits my offer?",
    a: "Pick Debut if you need a clear page and a working checkout or application. Choose Main Stage if you also need to collect leads, follow up by email and welcome members. Choose Headliner for several offers and six months of content after launch.",
  },
  {
    q: "Who writes the copy?",
    a: "I do. Send your offer, your price, a few posts and the questions people ask before they buy. I’ll draft the copy and send it to you for review. If you have client results you can share, we’ll use them with permission.",
  },
  {
    q: "Do I have to change platforms?",
    a: "Usually you can keep your existing setup. I can connect Stripe or a booking form, use your email platform and connect a course or community on Kajabi, Skool or Teachable. We agree on the exact tools before you pay.",
  },
  {
    q: "How long does it take?",
    a: "Allow 2–3 weeks for Debut, 3–4 for Main Stage or 4–6 for Headliner, assuming you share materials and feedback on time. We agree on dates and scope in writing before you pay.",
  },
  {
    q: "Do I own the site after launch?",
    a: `Yes. You own the content, design and domain. I record a handoff video so you can edit the site yourself. Debut and Main Stage include one month of Care. Headliner includes three. After that it’s optional at ${money(CARE.price)} a month. ${CARE.text}`,
  },
  {
    q: "Who will I work with?",
    a: "I’m Vinay Juneja. I take one build at a time and work directly with you from India. If your project calls for a specialist, I’ll introduce them before they join.",
  },
  {
    q: "Do we sign an agreement?",
    a: "Yes. The agreement covers scope, price, dates and the mobile test for final approval. Anything extra gets a separate quote first.",
  },
];
