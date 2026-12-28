// One page per kind of client: the words they search and ask AI for, with the price in plain sight.
// The pages, the menu, their schema, the sitemap and the llms files all read from here.

import { BUILD, CARE_ROW, DATES, EXACT_NOTE, FIRST_NOTE, FROM, GROW, SPRINT_ROW, STARTS_AT, addonRow, buildRow, growRow, money } from "./home-data";
import type { SceneKind } from "./scenes";

type Titled = { title: string; text: string };

export type Industry = {
  path: string;
  /** Name and one line for the menu and the index. */
  name: string;
  short: string;
  topic: string;
  seoTitle: string;
  seoDescription: string;
  headline: [string, string];
  lede: string;
  /** The moving drawing under the headline. */
  scene: SceneKind;
  /** For the schema: who the page is written for. */
  audience: string;
  priceTitle: string;
  priceRows: string[][];
  priceNote: string;
  pagesTitle: string;
  pages: Titled[];
  kindsTitle: string;
  kinds: Titled[];
  /** The part that is different for these people. Text can hold [links](https://example.com). */
  care?: { title: string; items: Titled[]; note?: string };
  goodFit: string[];
  notFit: string[];
  faq: { q: string; a: string }[];
  /** Blog posts worth reading first. */
  reading: string[];
};

const PRICE_NOTE = `${STARTS_AT}. ${FIRST_NOTE} ${EXACT_NOTE}`;
const SEE_WORK = "You can see two on [the home page](/#work). They’re concepts, not client work, because 1655 is a new studio. That’s why the first 5 clients get extras free.";
const FOUND = "I set it up so they can: clear titles, fast pages, and answers written the way people ask. Nobody can promise you a spot on page one, and a new site takes time.";

const COACHES: Industry = {
  scene: "bio",
  path: "/websites-for-coaches",
  name: "Coaches",
  short: "Life, business, fitness and career",
  audience: "Life, business, fitness, career and executive coaches",
  reading: ["web-designers-for-coaches", "coaching-website-cost", "stan-store-vs-your-own-website"],
  topic: "Websites for coaches",
  seoTitle: "Websites for coaches, written and built",
  seoDescription: `Websites for coaches from ${money(BUILD.price)}: up to 5 pages, a sales page for your program, booking or checkout, and every word written.`,
  headline: ["Get found.", "Get booked."],
  lede: `I write, design and build websites for coaches. You get up to 5 pages, with a sales page for your main program and booking or checkout set up. ${FROM}.`,

  priceTitle: "What does a coaching website cost?",
  priceRows: [
    buildRow("Up to 5 pages and a sales page, with every word written, booking or payment set up, and SEO and AEO done."),
    growRow("Everything in Build, with up to 12 pages, 2 sales or landing pages, 15–20 blogs and 2 newsletters."),
    addonRow(BUILD, "platform"),
    addonRow(BUILD, "contract"),
    CARE_ROW,
    SPRINT_ROW,
  ],
  priceNote: PRICE_NOTE,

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
      a: `With me, from ${money(BUILD.price)}. That’s up to 5 pages and a sales page, with the copy written. You get your exact price on the call. Other designers publish prices from $995 to $15,000. [See what coaching websites cost](/blog/coaching-website-cost).`,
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
      a: FOUND,
    },
    {
      q: "Can I see coaching websites you’ve built?",
      a: SEE_WORK,
    },
  ],
};

const COURSE_CREATORS: Industry = {
  scene: "platforms",
  path: "/websites-for-course-creators",
  name: "Course creators",
  short: "Courses, cohorts and memberships",
  audience: "People who sell online courses, cohorts, memberships and workshops",
  topic: "Websites for course creators",
  seoTitle: "Websites for course creators, written and built",
  seoDescription: `Websites for course creators from ${money(BUILD.price)}: a sales page for your course, linked to Kajabi, Teachable or Skool, with every word written for you.`,
  headline: ["Sell the course.", "Skip the DMs."],
  lede: `I write, design and build websites for people who sell courses, cohorts and memberships. Your course stays on the platform it’s on. You get the page that sells it, linked to the checkout. ${FROM}.`,

  priceTitle: "What does a website for a course cost?",
  priceRows: [
    buildRow("Up to 5 pages and a sales page for your course, with every word written, payment set up, and SEO and AEO done."),
    growRow("Everything in Build, with up to 12 pages, 2 sales or landing pages, up to 3 waitlist or onboarding pages, 15–20 blogs and 2 newsletters."),
    addonRow(BUILD, "platform"),
    addonRow(GROW, "platform"),
    CARE_ROW,
    SPRINT_ROW,
  ],
  priceNote: PRICE_NOTE,

  pagesTitle: "What goes on a course website?",
  pages: [
    { title: "The course page", text: "What people can do by the end, what’s inside, who it isn’t for, the price, and the questions they ask before they pay." },
    { title: "A look inside", text: "A free lesson, the list of modules or a short clip. People want to see how you teach before they buy." },
    { title: "About you", text: "Why you’re the one to teach this, in a few short paragraphs." },
    { title: "Student work", text: "What your students made or changed, in their words, used with their permission." },
    { title: "Waitlist", text: "For courses that open and close. The page collects names between launches. This one comes with Grow." },
    { title: "Pay and get in", text: "The button goes to your platform’s checkout. I go through it end to end before launch, like a student would." },
  ],

  kindsTitle: "How do you teach?",
  kinds: [
    {
      title: "Self-paced course websites",
      text: "People buy these alone, at odd hours, without talking to you. So the page has to answer everything itself: how long it takes, how they get help, and what happens if it isn’t for them.",
    },
    {
      title: "Cohort and live program websites",
      text: "A cohort has a start date and a set number of seats, and the page says both. When the doors close, the same page takes names for the next one.",
    },
    {
      title: "Membership and community websites",
      text: "Everyone asks the same thing: what do I get each month? The page walks through a normal month inside, then gives the price, then says how to leave.",
    },
    {
      title: "Workshop websites",
      text: "A workshop page can be short. The date, what people will make, the price and one button. If you already have the words, the Sprint is often enough.",
    },
  ],

  care: {
    title: "Your course can stay where it is",
    items: [
      { title: "One place to learn", text: "Lessons, logins and progress stay in Kajabi, Teachable, Thinkific, Podia, Skool or Circle. Your students notice nothing." },
      { title: "One place to sell", text: "Your own site holds the pages people read before they pay. If you switch platforms next year, those pages and their Google visitors stay with you." },
      { title: "One link between them", text: "The buy button opens your platform’s checkout. If you want both set up or tidied, that’s [platform setup](/services/platforms)." },
    ],
  },

  goodFit: [
    "Your course, cohort or membership is live and people have paid for it.",
    "You want to keep the platform you’re on.",
    "You explain the course in your DMs before most sales.",
  ],
  notFit: ["The lessons aren’t made yet. Sell it to a few people first.", "You need the lessons written or filmed. You bring those."],

  faq: [
    {
      q: "Do I need a website if my course is on Kajabi or Teachable?",
      a: "Not always. Both come with sales pages, and for one small course that can be enough. Your own site helps when you sell more than one thing, want people to find you on Google, or might change platforms later.",
    },
    {
      q: "How much does a website for an online course cost?",
      a: `With me, from ${money(BUILD.price)}. That’s up to 5 pages and a sales page, with the copy written. Your platform’s own fee is separate, and you pay them directly. You get your exact price on the call.`,
    },
    {
      q: "Can you move my course to another platform?",
      a: "Yes, from Teachable, Thinkific, Podia or a Facebook group. Your members get invited across to the new place. [See how platform setup works](/services/platforms).",
    },
    {
      q: "Can people pay in instalments?",
      a: "Yes, if your platform’s checkout has payment plans. The page shows both prices side by side, so nobody has to ask.",
    },
    {
      q: "Do you write the course page?",
      a: "Yes, all of it. I write from your lessons, your posts and what students say, and you comment in a doc.",
    },
    { q: "How long does it take?", a: DATES },
    { q: "Can I see course websites you’ve built?", a: SEE_WORK },
  ],
  reading: ["kajabi-vs-skool", "how-much-does-a-sales-page-cost", "sales-page-first-screen"],
};

const CONSULTANTS: Industry = {
  scene: "search",
  path: "/websites-for-consultants",
  name: "Consultants",
  short: "Independent experts with a method",
  audience: "Independent business, marketing, HR, leadership and operations consultants",
  topic: "Websites for consultants",
  seoTitle: "Websites for consultants, written and built",
  seoDescription: `Websites for independent consultants from ${money(BUILD.price)}: your method, your services and your starting price on up to 5 pages, with every word written.`,
  headline: ["Look as good", "as your work."],
  lede: `I write, design and build websites for independent consultants. Someone hears your name, looks you up, and decides in a minute whether to write. Your site tells them what you fix, how you work and what it costs to start. ${FROM}.`,

  priceTitle: "What does a consulting website cost?",
  priceRows: [
    buildRow("Up to 5 pages and a sales page for your main service, with every word written, booking or payment set up, and SEO and AEO done."),
    growRow("Everything in Build, with up to 12 pages, 2 sales or landing pages, 15–20 blogs and 2 newsletters."),
    addonRow(BUILD, "contract"),
    addonRow(GROW, "apps"),
    CARE_ROW,
    SPRINT_ROW,
  ],
  priceNote: PRICE_NOTE,

  pagesTitle: "What goes on a consulting website?",
  pages: [
    { title: "Home", text: "The problem you fix and who you fix it for, in one line a busy person can repeat to their boss." },
    { title: "How you work", text: "Your method in a few steps: what you do, what they do, and what they have at the end." },
    { title: "Ways to hire you", text: "Two or three services, each with a price, a range or a starting point." },
    { title: "Work so far", text: "What was wrong, what you did, what changed. Names stay out if your contract says so." },
    { title: "About you", text: "The experience that matters for this problem, and not your whole CV." },
    { title: "Get in touch", text: "A calendar or a short form that asks the few things you need to know before a first call." },
  ],

  kindsTitle: "What do you consult on?",
  kinds: [
    {
      title: "Business and strategy consultant websites",
      text: "Your real rival is a client who decides to do nothing. The page shows what waiting costs, explains your method and offers one small way to start, like a paid review.",
    },
    {
      title: "Marketing consultant websites",
      text: "People judge your work by your own site first. It has to load fast, read clearly and do what you tell clients to do.",
    },
    {
      title: "HR and leadership consultant websites",
      text: "More than one person reads the page before anyone signs. It answers all of them: what changes for the team, roughly what it costs, and how you handle private information.",
    },
    {
      title: "Operations and tech consultant websites",
      text: "Plain words win. The page says what will run better and for whom, and leaves the names of the tools for further down.",
    },
  ],

  care: {
    title: "Your best work is under an NDA. Now what?",
    items: [
      { title: "Leave the name out", text: "“A 40-person software company” tells a buyer more than a logo does. They’re looking for someone like them." },
      { title: "Show how you think", text: "Take a problem your clients often have and write up how you’d go about it. No client needed, and nothing private in it." },
      { title: "Ask for one line", text: "A client who can’t share the details may still be happy to say they’d hire you again. I help you ask." },
    ],
  },

  goodFit: [
    "You work under your own name, alone or with a small team.",
    "Most of your work comes from people who know you, and new ones look you up first.",
    "You have a method, a package or a day rate you can put on a page.",
  ],
  notFit: ["You need a big company site with logins or a careers section.", "You want someone to run your LinkedIn or find you leads."],

  faq: [
    {
      q: "Should a consultant put prices on their website?",
      a: "A starting price or a range, yes. It saves you calls with people who can’t pay, and tells the others they can. If every job is different, show what the first step costs.",
    },
    {
      q: "Do I need a website if I have LinkedIn?",
      a: "LinkedIn is where people notice you. Your site is where they check you. It answers the next two questions, what do I get and what does it cost, without other people’s posts around it.",
    },
    {
      q: "How much does a consulting website cost?",
      a: `With me, from ${money(BUILD.price)}. That’s up to 5 pages and a sales page, with the copy written. You get your exact price on the call.`,
    },
    {
      q: "Do you write the words?",
      a: "Yes, every page. I write from your proposals, your slides and our call, and you comment in a doc.",
    },
    { q: "Will people find it on Google and ChatGPT?", a: FOUND },
    { q: "How long does it take?", a: DATES },
    { q: "Can I see consulting websites you’ve built?", a: SEE_WORK },
  ],
  reading: ["sales-page-first-screen", "how-much-does-a-sales-page-cost", "sell-without-dms"],
};

const THERAPISTS: Industry = {
  scene: "website",
  path: "/websites-for-therapists",
  name: "Therapists",
  short: "Private practices and counsellors",
  audience: "Therapists, counsellors and psychologists in private practice",
  topic: "Websites for therapists",
  seoTitle: "Websites for therapists in private practice",
  seoDescription: `Websites for therapists and counsellors from ${money(BUILD.price)}: who you help, what it costs and how to start, written with care and built for private practice.`,
  headline: ["A calm page.", "A clear first step."],
  lede: `I write, design and build websites for therapists and counsellors in private practice. Someone having a hard week should be able to see that you can help, what it costs and how to reach you, without hunting for it. ${FROM}.`,

  priceTitle: "What does a therapist website cost?",
  priceRows: [
    buildRow("Up to 5 pages, with every word written, a link to your booking system, and SEO and AEO done."),
    growRow("Everything in Build, with up to 12 pages, 15–20 blogs on what your clients search for, and 2 newsletters."),
    addonRow(BUILD, "contract"),
    CARE_ROW,
    SPRINT_ROW,
  ],
  priceNote: PRICE_NOTE,

  pagesTitle: "What goes on a therapist’s website?",
  pages: [
    { title: "Home", text: "Who you help and what it’s like to start, in plain words. No stock photo of stacked stones." },
    { title: "What you help with", text: "Anxiety, couples, grief, burnout. People search for their problem long before they search for a method." },
    { title: "Fees and insurance", text: "What a session costs, which insurance you take, and what happens if someone has to cancel." },
    { title: "About you", text: "Your training, your licence and a little of who you are. People are choosing a person." },
    { title: "The first session", text: "What happens, how long it lasts and what they don’t have to prepare, so nobody arrives scared of it." },
    { title: "Get in touch", text: "A phone number, a link to your booking system, or a short form that doesn’t ask for anything private." },
  ],

  kindsTitle: "What kind of practice is it?",
  kinds: [
    {
      title: "Solo private practice websites",
      text: "It’s your name on the door, so the page sounds like you. One photo, one clear way to reach you, and a line that says whether you’re taking new clients.",
    },
    {
      title: "Online therapy websites",
      text: "Where you’re licensed goes near the top. Someone in the wrong state should find out in the first few seconds, not after they’ve told you their story.",
    },
    {
      title: "Couples and family therapy websites",
      text: "Two people read this page, and one of them may not want to be there. It speaks to both, and takes nobody’s side.",
    },
    {
      title: "Group practice websites",
      text: "Each therapist gets a short profile: who they see, which days, and whether they have space. People can pick without phoning first.",
    },
  ],

  care: {
    title: "Three things to get right",
    items: [
      {
        title: "Kind words from clients",
        text: "Psychologists [don’t ask current therapy clients for testimonials](https://www.apa.org/ethics/code), and counsellors [don’t ask former ones either](https://www.counseling.org/docs/default-source/default-document-library/ethics/2014-aca-code-of-ethics.pdf). So I build trust with your training, your way of working and words from colleagues.",
      },
      {
        title: "Contact forms",
        text: "A form on a website is the wrong place for someone’s history. Yours asks for a name and a way to reply, says so, and leaves the rest to the secure system you already use.",
      },
      {
        title: "Tracking",
        text: "In the US, health privacy rules [can cover tracking tools on pages where people book](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html). I keep ad pixels and visit recordings off those pages.",
      },
    ],
    note: "This is how I build, not legal advice. Your licensing board has the last word.",
  },

  goodFit: [
    "You run a private practice, alone or with a few others.",
    "You’re in a directory like Psychology Today and want a page that’s yours.",
    "You’d like people to know your fees before the first call.",
  ],
  notFit: ["You need records, billing or video software. I link to the one you use.", "You want ads run."],

  faq: [
    {
      q: "Do I need a website if I’m on Psychology Today?",
      a: "A directory puts you in a list with everyone else nearby. Your own site is what people open next, to see whether you feel right. Keep both, and link them.",
    },
    {
      q: "Should therapists show their fees?",
      a: "Yes. It’s one of the first things people need to know, and asking can feel awkward. If you have a sliding scale, say so on the same page.",
    },
    {
      q: "Does a therapist’s website have to be HIPAA compliant?",
      a: "A site that only describes your practice doesn’t hold patient records. The parts that do, like intake forms, belong in a system that signs a HIPAA agreement with you. I link to yours and keep private questions off the site. For a legal answer, ask a HIPAA specialist.",
    },
    {
      q: "How much does a therapist website cost?",
      a: `With me, from ${money(BUILD.price)}. That’s up to 5 pages, with the copy written. You get your exact price on the call.`,
    },
    {
      q: "Do you write the words?",
      a: "Yes, every page. I write from a call with you and anything you’ve already written, and nothing goes live until you’re comfortable with every line.",
    },
    { q: "How long does it take?", a: DATES },
    { q: "Can I see therapist websites you’ve built?", a: SEE_WORK },
  ],
  reading: ["sales-page-first-screen", "coaching-website-cost", "linktree-vs-home-base"],
};

const SPEAKERS: Industry = {
  scene: "emails",
  path: "/websites-for-speakers-and-authors",
  name: "Speakers and authors",
  short: "Talks, books and workshops",
  audience: "Keynote speakers, workshop leaders and nonfiction authors",
  topic: "Websites for speakers and authors",
  seoTitle: "Websites for speakers and authors",
  seoDescription: `Websites for speakers and authors from ${money(BUILD.price)}: a speaking page planners can use, a book page readers can buy from, and every word written.`,
  headline: ["Get the stage.", "Sell the book."],
  lede: `I write, design and build websites for speakers and authors. An event planner wants to see you on a stage and know your topics. A reader wants the book. Your site gives each of them what they came for. ${FROM}.`,

  priceTitle: "What does a speaker or author website cost?",
  priceRows: [
    buildRow("Up to 5 pages and a sales page for your talk or your book, with every word written, booking or payment set up, and SEO and AEO done."),
    growRow("Everything in Build, with up to 12 pages, 2 sales or landing pages, 15–20 blogs and 2 newsletters."),
    addonRow(BUILD, "contract"),
    CARE_ROW,
    SPRINT_ROW,
  ],
  priceNote: PRICE_NOTE,

  pagesTitle: "What goes on a speaker or author website?",
  pages: [
    { title: "Home", text: "Two doors on the first screen: book me to speak, and get the book. Everyone knows which one is theirs." },
    { title: "Speaking", text: "A short clip, your talk titles, what the audience walks away with, and where you’ve spoken." },
    { title: "For event planners", text: "Your bio in two lengths, photos they can print and what you need on stage, all in one place." },
    { title: "The book", text: "What it’s about, who it’s for, a sample chapter, and a link to every shop that sells it." },
    { title: "Email list", text: "A free chapter or your slides in return for an email. Your next book starts with these people." },
    { title: "Ask for a date", text: "A form that asks for the date, the place, the audience and the budget, so your first reply can be a real one." },
  ],

  kindsTitle: "What do people know you for?",
  kinds: [
    {
      title: "Keynote speaker websites",
      text: "Planners compare several speakers at once. Video comes first, then topics, then signs that you’re easy to work with.",
    },
    {
      title: "Workshop leader websites",
      text: "The buyer is often a training or HR team. They need the outline, the group size, the length and what people take back to work.",
    },
    {
      title: "Nonfiction author websites",
      text: "The book is the front door. After it comes what a reader can do next: a talk, a course, a call.",
    },
    {
      title: "Websites for a first book or first talk",
      text: "No stage video yet? Record five minutes of your talk at home and put that up. It’s honest, and it still shows how you sound.",
    },
  ],

  goodFit: [
    "You speak at events, or you have a book out or a date for one.",
    "People find you after an event or a podcast and can’t tell what to do next.",
    "You also sell coaching, a course or workshops, and want it all in one place.",
  ],
  notFit: ["You need the book edited, designed or published.", "You want someone to pitch you to events."],

  faq: [
    {
      q: "What should a speaker website include?",
      a: "A short clip of you speaking, your talk titles with one line each, who you’ve spoken to, a bio and photos planners can download, and a form that asks for the date and the budget.",
    },
    {
      q: "Should I put my speaking fee on my website?",
      a: "A “from” price saves time on both sides. If your fee changes with travel and audience, leave it off and ask for their budget in the form.",
    },
    {
      q: "Should my book have its own website?",
      a: "Give it a page on your own site instead. A site just for the book gets old with the book, and you start from zero with the next one.",
    },
    {
      q: "How much does an author or speaker website cost?",
      a: `With me, from ${money(BUILD.price)}. That’s up to 5 pages and a sales page, with the copy written. You get your exact price on the call.`,
    },
    {
      q: "Can you edit my speaker video?",
      a: "No, you bring the clip. I put it where it belongs and make sure it plays fast on a phone.",
    },
    { q: "How long does it take?", a: DATES },
    { q: "Can I see speaker or author websites you’ve built?", a: SEE_WORK },
  ],
  reading: ["sales-page-first-screen", "sales-funnel-for-coaches", "sell-without-dms"],
};

export const INDUSTRIES: Industry[] = [COACHES, COURSE_CREATORS, CONSULTANTS, THERAPISTS, SPEAKERS];

export const industryAt = (path: string) => INDUSTRIES.find((x) => x.path === path)!;
