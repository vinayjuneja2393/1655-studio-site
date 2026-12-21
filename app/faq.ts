// Shown on the home page, mirrored into FAQPage schema and written into llms.txt / llms-full.txt,
// so every place an engine reads says the same thing. Ordered the way a buyer thinks it through.
import { CARE, PLANS_SUMMARY, TEARDOWN, money } from "./home-data";

/** The plans summary in short paragraphs, so it reads easily when an answer opens. */
const PRICES = PLANS_SUMMARY.replace(" Every plan includes", "\n\nEvery plan includes").replace(" Not ready", "\n\nNot ready");

export const FAQ = [
  {
    q: "What does 1655 Studio do?",
    a: "1655 writes and builds sales pages and websites for creators, coaches and consultants. It writes your offer, designs and builds your home base (the page your bio link points to), and sets up checkout and email follow-up, so people who are ready to buy can pay without waiting on your DMs.",
  },
  {
    q: "Who is 1655 for, and who isn’t it for?",
    a: "Creators, coaches and consultants who already sell a named offer, usually priced between $1,000 and $5,000, with an audience under 50,000. Think fitness, money, business, career and life coaches, podcasters who sell coaching or a course, and consultants with a method. It isn’t a fit if you need a logo on its own, ads, or a long-term social media manager.",
  },
  {
    q: "What exactly do I get?",
    a: "One of three plans.\n\nDebut gets your business online: a website of up to 5 pages, a sales page, your copy written, SEO and AEO done for you, and how-to videos.\n\nMain Stage adds up to 8 pages, a blog with 5 to 7 posts, your course or community platform, a content plan and AI tools.\n\nHeadliner adds every platform you sell on, email and a newsletter, more sales pages, up to 8 blog posts a month for 6 months, and 3 months of social posts planned and tested with you.\n\nEvery plan includes Care free after launch: 1 month with Debut and Main Stage, 3 months with Headliner. The exact scope goes in writing after the plan call, so you know what’s included before you pay.",
  },
  {
    q: "Do you write the copy, or do I?",
    a: "1655 writes it. Your sales copy is written from the content you already have, and your site’s words are rewritten from top to bottom.\n\nMost pages don’t lose buyers because of the design; they lose them because the offer is unclear, the price is hidden or the proof is buried. Your own words, posts and client results are the raw material.",
  },
  {
    q: "Which platforms do you build on? Do I have to switch?",
    a: "Whatever fits your business.\n\nHome bases are built in Framer, inside Kajabi, or in custom code (like Astro on Vercel) when you need more control. Courses and communities stay where they work best: Kajabi, Skool, Teachable, Thinkific, Podia or Circle. Emails go in Kit, Beehiiv or Substack.\n\nYou don’t have to move platforms unless the one you’re on is the problem; the only thing that usually goes is the Linktree or Stan link in your bio.",
  },
  {
    q: "How long does a project take?",
    a: "Debut takes 2–3 weeks, Main Stage 3–4 weeks, and Headliner 4–6 weeks, then 6 months of content work together. The timeline is agreed in writing before work starts, and it holds as long as feedback and materials arrive on time.",
  },
  {
    q: "How much does it cost, and how do I pay?",
    a: `${PRICES}\n\nEvery plan is shaped on a short call around what you sell, and the price is fixed before you pay.\n\nDebut and Main Stage: 50% to start, 50% at launch. Headliner: 50% to start, 25% at launch, 25% a month later.\n\nPrices are in US dollars, paid by bank transfer, or UPI for clients in India. Anything outside the agreed scope is quoted separately, so there are no surprise bills.`,
  },
  {
    q: "Can I start with something smaller than a plan?",
    a: `Yes: the ${money(TEARDOWN.price)} ${TEARDOWN.name}. ${TEARDOWN.text}\n\n${TEARDOWN.credit} ${TEARDOWN.vsFree}\n\nPaid in full by payment link, no call needed. Start by telling Vinay about your page at 1655.studio/#start-smaller.`,
  },
  {
    q: "What do you need from me to start?",
    a: "Your offer details and price, photos or video of you, and any proof you have: testimonials, results, screenshots of client messages. If you don’t have a brand yet, that’s fine; 1655 creates a simple brand system as part of the project.",
  },
  {
    q: "Do I own the site? Can I edit it myself?",
    a: `Yes. You own the content, the design and the domain. You can update text and images yourself.\n\nYour plan also includes Care free for the first month (three with Headliner) for blogs, search checks and edits. After that, Care is ${money(CARE.price)} a month if you want to keep it. 1655 keeps a copy of the work for its portfolio.`,
  },
  {
    q: "What happens after launch?",
    a: `Your bio links point to the new home base, checkout and emails are live, and you can run it yourself.\n\nCare starts free at launch, for 1 month with Debut and Main Stage or 3 with Headliner: blogs written or updated, a monthly search check, and up to 10 hours of site edits and copy changes. After that, Care is ${money(CARE.price)} a month if you want to keep it.`,
  },
  {
    q: "Can you guarantee results?",
    a: "No one honest can promise followers, virality or a revenue number, because sales also depend on your offer and your audience. What 1655 does is remove the places buyers drop off, so more of the interest you already get can turn into calls and sales.",
  },
  {
    q: "Who will I actually work with?",
    a: "Vinay Juneja, the founder, directly. 1655 is a solo studio; trusted contractors join only when a job needs them. Work is remote from India, with clients mostly in the US, through async updates and calls booked in your time zone.",
  },
  {
    q: "Is there a contract?",
    a: "Yes. Every project has a written contract covering scope, price and timeline, and an NDA if you need one.",
  },
  {
    q: "I’m not sure what I need. Where do I start?",
    a: "Book a call at cal.com/1655studio and you’ll get a free video teardown of what’s costing you buyers within 24 hours, before we even talk.\n\nOr start with the free bio link audit at 1655.studio/check: 8 yes-or-no questions, one minute, and a fix plan you can download. No email needed.",
  },
];
