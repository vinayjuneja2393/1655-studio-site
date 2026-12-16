// Blog posts. Each one has its own folder under app/blog/<slug>; the text lives here so the
// index, the post page, the sitemap, the schema and llms-full.txt all read the same words.

import { PLANS, money } from "./home-data";

const [DEBUT] = PLANS;

// Text can hold [links](https://example.com); PostPage turns them into anchors.
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Set when the post has been rewritten. Same format. */
  updated?: string;
  /** Two short lines for the cover art. */
  cover: [string, string];
  tone: "pink" | "yellow" | "coral";
  /** The service this post leads to. The two pages link to each other. */
  service: string;
  body: Block[];
};

const p = (text: string): Block => ({ type: "p", text });
const h2 = (text: string): Block => ({ type: "h2", text });
const ul = (...items: string[]): Block => ({ type: "ul", items });
const ol = (...items: string[]): Block => ({ type: "ol", items });
const table = (head: string[], ...rows: string[][]): Block => ({ type: "table", head, rows });

export const POSTS: Post[] = [
  {
    slug: "best-link-in-bio-for-coaches",
    service: "home-base",
    title: "The best link in bio for coaches in 2027",
    description:
      "The best link in bio for a coach with a program is a page on your own domain. For small products, use Stan Store or Beacons. Nothing to sell yet? Use free Linktree.",
    date: "2026-12-16",
    cover: ["Four links.", "One pick."],
    tone: "pink",
    body: [
      p("Prices below come from each company’s own pages, checked on December 16, 2026. I compared what they publish. I didn’t run every tool for a month. I also build pages for coaches, so I have a side in this, and I’ve said where a $0 tool beats me."),
      table(
        ["Best for", "Pick", "What it costs", "Their cut of a sale"],
        ["A program, course or package", "A page on your own domain", "From [$19 a year](https://carrd.co/pro) plus a domain", "None"],
        ["Templates, guides and paid calls", "Stan Store", "[$29 or $99 a month](https://stan.store/blog/stan-store-pricing/)", "0%"],
        ["Small products on a budget", "Beacons", "[$0, $10, $30 or $100 a month](https://beacons.ai/i/pricing)", "9%, or 0% from $30"],
        ["A plain list of links", "Linktree", "[$0, or $7 to $30 a month](https://linktr.ee/s/pricing) billed yearly", "0% on Pro and Premium"],
      ),
      p("The $19 is Carrd’s Pro Standard plan, if you build the page yourself. Linktree’s 0% is for [customers who joined from October 2026](https://linktr.ee/help/articles/11410206-about-transaction-processing-fees). Card processing fees are separate on all of them."),
      h2("Selling a program? Use your own page"),
      p("Nobody buys a $1,500 program from a button that says “Work with me”. They want to know who it’s for, what’s in it, what it costs and whether it worked for someone like them. A page has room for that. A list of links doesn’t."),
      p("Your own page also sits on an address you keep. If you change tools next year, the link in your bio and in every old post still works."),
      p("It can be one page. You don’t need a blog or five tabs to start."),
      h2("Selling small products? Use Stan Store or Beacons"),
      p("If you sell a $29 guide or a $75 call, people decide fast. A storefront with a photo, a price and a checkout is enough, and you can have one up today."),
      p("Watch the cut. Beacons takes 9% of store sales on its Free and $10 plans. On a $1,500 program that’s $135 a sale, so the $30 plan with no cut pays for itself on the first one."),
      h2("Nothing to sell yet? Use free Linktree"),
      p("A list of links is fine while you’re still working out what you offer. Don’t pay me, or anyone, to build a page for a program you haven’t sold yet."),
      h2("What a year costs"),
      table(
        ["Tool", "Plan", "A year"],
        ["Linktree", "Pro, billed yearly", "$168"],
        ["Stan Store", "Creator, billed yearly", "$300"],
        ["Beacons", "Creator Plus, billed yearly", "$300"],
        ["Your own page", "Carrd Pro Standard, built by you", "$19 plus a domain"],
        ["Your own page", "Written and built by me", `${money(DEBUT.founder)} founder rate, regularly ${money(DEBUT.price)}, once`],
      ),
      h2("How to choose in one minute"),
      ol(
        "Write down the one thing you most want people to buy.",
        "If it costs more than about $300, or people ask questions before they pay, give it a page.",
        "If it’s cheaper and simple, use a storefront.",
        "If you can’t answer the first question, keep the free list and go sell something in your DMs.",
      ),
      p("The $300 line is my own rule of thumb, not a statistic. Your DMs will tell you the real number. It’s the price where people stop paying straight away and start asking."),
      p("Already on one of these? Compare [Linktree and your own page](/blog/linktree-vs-home-base) or [Stan Store and your own website](/blog/stan-store-vs-your-own-website). Or run the [free bio link audit](/check) and see where buyers drop off."),
    ],
  },
  {
    slug: "stan-store-vs-your-own-website",
    service: "home-base",
    title: "Stan Store vs your own website for coaches in 2027",
    description:
      "Stan Store is better if you sell small products and need a checkout this week. Your own website is better if you sell one main program people ask questions about.",
    date: "2026-12-16",
    cover: ["Rent a stall.", "Own the shop."],
    tone: "coral",
    body: [
      p("I build websites for coaches, so I have a side in this. Stan is still the better choice for some of you, and I’ll say when. Stan’s prices are from its own site, checked on December 16, 2026."),
      table(
        ["", "Stan Store", "Your own website"],
        ["Cost", "[$29 or $99 a month](https://stan.store/blog/stan-store-pricing/), or $300 or $948 a year", "From $19 a year plus a domain if you build it, or a one-off fee if someone builds it for you"],
        ["Cut of each sale", "0%, plus card processing", "0%, plus card processing"],
        ["Time to set up", "An afternoon", "A weekend on your own, or a few weeks done for you"],
        ["Address", "stan.store/yourname. Your own domain is listed on its top plan", "yourname.com"],
        ["Room to explain an offer", "A product page", "As much as you need"],
        ["Can show up in Google", "Hard, with one store page", "Yes, if you write pages people search for"],
        ["If you stop paying", "The store goes away", "You keep the words, the design and the domain"],
      ),
      h2("Choose Stan Store if"),
      ul(
        "You sell guides, templates, workshops or paid calls, mostly under a few hundred dollars.",
        "Your buyers come from Instagram or TikTok and already trust you.",
        "You want to take money this week and don’t want to think about a website.",
      ),
      h2("Choose your own website if"),
      ul(
        "Most of your income comes from one program, usually $1,000 or more.",
        "People DM you questions before they pay, and it’s the same questions every time.",
        "You want to be found by people who don’t follow you yet.",
        "You want your page to look like it belongs to you and not to an app.",
      ),
      h2("Can you use both?"),
      p("Yes, and it’s often the sensible answer. Point your bio link at your own page. Put the program at the top with its price and proof. Then add one link further down to your Stan Store for the small stuff."),
      p("Don’t do it the other way round. If the store comes first, your $2,000 program sits in a list next to a $19 template, and it starts to look like one more item."),
      h2("When to switch"),
      p("Look at your last ten sales. If most of the money came from the program, and most of those people messaged you first, Stan isn’t doing the selling. You are. That’s when a page earns its cost."),
      p("If most of the money came from small products that sold while you were asleep, stay where you are. It’s working."),
      h2("What it costs to leave"),
      p("You can keep your Stan Store running while the page gets built, so there’s no gap. Export your customer and email list first. Then change one link in your bio."),
      p("Here’s [what a sales page costs](/blog/how-much-does-a-sales-page-cost), with sources, and [what I include in mine](/services/sales-pages)."),
    ],
  },
  {
    slug: "how-much-does-a-sales-page-cost",
    service: "sales-pages",
    title: "How much does a sales page cost for a coach in 2027?",
    description:
      "A sales page for a coach costs $1,500 to $15,000 for the words alone, $800 to $2,500 for a simpler custom page, or $200 to $600 if you do it yourself.",
    date: "2026-12-15",
    updated: "2026-12-16",
    cover: ["The price,", "in writing."],
    tone: "yellow",
    body: [
      p("Nobody has published a proper 2027 price list for this yet. These are the newest prices I could find, checked on December 16, 2026. I sell sales pages, so I have a side, and that’s why every number links to where it came from. They’re asking prices, mostly from companies that sell this work, not a neutral survey."),
      h2("What people charge"),
      table(
        ["What you’re buying", "Published price", "Source"],
        ["Copy for a short landing page", "$300 to $5,000, depending on experience", "[Mediabistro](https://www.mediabistro.com/employer/blog/trends/freelance-copywriter-rates)"],
        ["Copy for a sales page", "$1,500 to $15,000 or more", "[NewMedia](https://newmedia.com/blog/copywriting-rates)"],
        ["Copy for a long sales page", "$3,500 to $5,000 or more from a beginner, up to $25,000 or more from a top writer", "[AWAI price guide, 2025](https://www.professionalwritersalliance.com/wp-content/uploads/2025/01/State_of_the_Industry_2025.pdf)"],
        ["A custom page for one coaching program", "$800 to $2,500 each", "[Project Cost Estimator, 2026](https://projectcostestimator.com/blog/coaching-business-website-cost-2026)"],
        ["Landing page design", "$15 to $30 an hour", "[Upwork](https://www.upwork.com/hire/landing-pages-freelancers/)"],
        ["Doing it yourself with a template, AI-assisted copy and a testimonial tool", "$200 to $600", "[Project Cost Estimator, 2026](https://projectcostestimator.com/blog/coaching-business-website-cost-2026)"],
        ["Copy, design and checkout together, plus a site of up to 5 pages", `${money(DEBUT.founder)} founder rate, regularly ${money(DEBUT.price)}`, "[1655, my own price](/#pricing)"],
      ),
      p("The first three rows are for words only. You still need someone to design the page, build it and connect the checkout. The $800 to $2,500 row is for production, so ask who writes it."),
      h2("Why one page can cost $1,500 or $15,000"),
      ul(
        "Research. Interviewing your clients and reading their messages takes days. A cheap quote usually skips it.",
        "Your price. A page for a $3,000 program has more doubts to answer than a page for a $29 template.",
        "How finished your offer is. If the writer has to name it, price it and shape it, you’re paying for that too.",
        "What’s included. Design, checkout, emails and a thank-you page are often separate lines on the bill.",
      ),
      h2("What a full quote should include"),
      ol(
        "The copy, from headline to FAQ.",
        "Design that matches the rest of your brand.",
        "The build, on the platform you already use.",
        "Checkout or an application form, tested with a real payment.",
        "A check on a real phone, since that’s where your followers open it.",
        "A date, and how many rounds of changes you get.",
      ),
      p("If one of those is missing, ask who does it and what it costs. That’s where a cheap page gets expensive."),
      h2("How to tell if it’s worth it"),
      p("Divide the price of the page by the price of your program. A $3,000 page for a $1,500 program has to bring in two sales you wouldn’t have made otherwise. If you can’t picture where those two people come from, fix that first. A page can’t sell to visitors you don’t have."),
      h2("When not to hire anyone"),
      p("Don’t pay for a sales page if you’ve never sold the program. Sell it to a few people in your DMs first, and write down every question they ask. Those questions are your first draft. Put the answers on a simple page with the price and a way to pay, and see what happens."),
      p("It’s also too early if you’re still changing what’s in the program every month. You’d be paying to rewrite the page each time."),
      h2("What I charge, and why it’s lower"),
      p(`My smallest plan is ${money(DEBUT.price)}. I work alone, so there’s no team to pay for, and you talk to the person who writes and builds the page. The first 5 clients pay ${money(DEBUT.founder)} in return for a video testimonial. [What’s in the sales page service](/services/sales-pages).`),
      h2("Ask these before you pay anyone"),
      ul(
        "Who writes the words, you or me?",
        "Do you build the page, or hand me a document?",
        "Will you set up the checkout and test it?",
        "What happens if I don’t like the first draft?",
        "Do I own everything at the end?",
      ),
    ],
  },
  {
    slug: "linktree-vs-home-base",
    service: "home-base",
    title: "Linktree vs your own page: which should coaches use?",
    description:
      "Linktree is fine until you have something to sell. Once you sell a program, use your own page, so people see the offer, price and proof first.",
    date: "2026-12-01",
    updated: "2026-12-16",
    cover: ["9 buttons.", "1 buyer."],
    tone: "pink",
    body: [
      table(
        ["", "Linktree", "Your own page"],
        ["What buyers see", "A list of buttons", "Your offer, price and proof"],
        ["Address", "linktr.ee/yourname", "yourname.com"],
        ["Cost", "Free, or [$7 to $30 a month](https://linktr.ee/s/pricing) billed yearly", "A domain, hosting and the time or money to build it"],
        ["Cut of each sale", "0% on Pro and Premium for [customers who joined from October 2026](https://linktr.ee/help/articles/11410206-about-transaction-processing-fees)", "None"],
        ["Best when", "You have nothing to sell yet", "You sell a program, course or package"],
      ),
      p("Thinking about Stan Store or Beacons too? I compared all four in [the best link in bio for coaches](/blog/best-link-in-bio-for-coaches)."),
      h2("Your bio link has nine buttons. Buyers need one."),
      p("Somebody watches your reel, nods, and taps your bio link. That tap is the most valuable moment you have. They chose to leave the app to find out more about you. What they find next decides whether that interest turns into a sale or a closed tab."),
      p("For most coaches and creators, what they find is a list. Nine buttons: the podcast, the free guide, the YouTube channel, a discount code, the program, “work with me”, a newsletter, a booking link and something from 2023."),
      h2("What a list of links asks your buyer to do"),
      p("A list hands the decision back to the person least ready to make it. They don’t know which button is for them. They don’t know what the program costs, what’s in it, or whether people like them got results. So they guess, or they leave, or they DM you to ask. Every one of those DMs is a sale you now have to close by hand."),
      p("None of that is the tool’s fault. Linktree, Stan and Beacons do exactly what they say. The problem is that a list of links isn’t a page that sells."),
      h2("What your own page does instead"),
      p("I call it a home base: one page your bio link points to. It’s built around the one or two things you actually sell, and it answers a buyer’s questions before they ask them:"),
      ul(
        "Who it’s for, in their words, not yours.",
        "What you sell, by name.",
        "What it costs, or at least a range.",
        "Proof from people like them.",
        "One clear next step: book, buy or join.",
      ),
      p("Everything else (the podcast, the free guide, the YouTube channel) can still live on the page. It just sits below the offer instead of competing with it."),
      h2("When a Linktree is still fine"),
      p("If you don’t sell anything yet, a list of links is fine. It’s also fine if the list has one link on it, pointing at a real sales page. The trouble starts when you have a real offer with a real price, and the way to it is button number six."),
      h2("How to tell if yours is costing you sales"),
      ol(
        "Open your bio link on your phone, as if you’d never heard of yourself.",
        "Count the taps from the first screen to a price. More than two is too many.",
        "Look for proof on the first screen. Without it, a stranger has no reason to trust the price when they find it.",
        "Count how many of last month’s sales started with “hey, how much is…” in your DMs.",
      ),
      p("If that last number is most of them, your bio link isn’t selling. You are, one message at a time."),
      h2("What to do this week"),
      p("You don’t need a new site to start. Move your main offer to the top of whatever you use now. Add the price, or a range. Put one line of proof under it. Cut every link nobody has clicked in a month. That alone will change what your DMs look like."),
      p("When you’re ready for a page that does the whole job, that’s what a home base is for."),
    ],
  },
  {
    slug: "sales-page-first-screen",
    service: "sales-pages",
    title: "Sales page first screen: 6 things it needs on a phone",
    description:
      "The first screen of your sales page is about 600 pixels tall on a phone. Six things it needs before anyone scrolls, and four it can drop.",
    date: "2026-12-01",
    cover: ["600px", "to say yes."],
    tone: "yellow",
    body: [
      p("On a phone, the first screen of your sales page is about 600 pixels tall. That’s where most visitors decide whether the page is for them. If the answer isn’t obvious, they don’t scroll to find out. They go back to the app."),
      p("When I look at a coaching page, the first screen is where I start. These are the six things I check, in order."),
      h2("1. It names the buyer’s problem, not your service"),
      p("“1:1 coaching for high performers” describes you. “You make good money and still feel behind every month” describes them. The second one makes the right person stop. Lead with the problem, in the words your clients use when they message you."),
      h2("2. The offer has a name"),
      p("“My coaching” isn’t an offer. “The 12-Week Strength Reset” is. A name makes the thing feel real and finished, and it gives people something to ask for. If your offer doesn’t have a name yet, give it one before you touch the page."),
      h2("3. There’s a price, or at least a range"),
      p("Hiding the price doesn’t make people curious. It makes them assume it’s too expensive, or it makes them DM you, which puts you back to closing every sale by hand. You don’t need the exact number on the first screen. “From $1,200” or “payment plans available” is enough to let the right buyers keep reading."),
      h2("4. Proof is visible without scrolling"),
      p("One line is enough: a short quote, a result, a screenshot of a client message. Put it under the headline, not in a testimonial section halfway down. Strangers need a reason to believe you before they’ll read why they should."),
      h2("5. There’s one clear next step, and maybe a second"),
      p("One main button that says exactly what happens: “Book a 20-minute call”, “Join the waitlist”, “Start for $400”. If you only offer calls, add a smaller second option for people who aren’t ready, like a free guide or a short quiz. Not everyone wants to talk to you on day one."),
      h2("6. It looks like it costs what you charge"),
      p("This one is hard to measure and easy to feel. A $3,000 program on a page that looks like a free template makes people hesitate. It doesn’t need to be fancy. It needs to be clean, fast on a phone and consistent with how you look everywhere else."),
      h2("What the first screen doesn’t need"),
      ul(
        "Your full story. That’s what the about section is for.",
        "A slider. Nobody waits for slide three.",
        "Five buttons. Pick one, two at most.",
        "Logos of podcasts you were on once, unless they’re the proof your buyer cares about.",
      ),
      h2("A five-second test"),
      p("Show the first screen of your page to someone who doesn’t know you, for five seconds. Then ask three things: who is this for, what does it cost, and what would you tap? If they can’t answer all three, start there."),
    ],
  },
  {
    slug: "sell-without-dms",
    service: "emails",
    title: "Selling in DMs: how to stop closing every sale by hand",
    description:
      "Selling in DMs is a good way to start a sale and a bad way to finish one. Five steps to move the selling onto a page and keep the good chats.",
    date: "2026-12-01",
    cover: ["Seen", "at 2:14am."],
    tone: "coral",
    body: [
      p("DM selling works. That’s exactly why so many coaches and creators are stuck doing it. Someone replies to a story, you chat, you send the details, they pay. It feels personal because it is."),
      p("The problem is what it costs you. Every sale needs you awake, online and quick to reply. Buyers who’d happily pay at 2am wait until you’re up. And everyone asks the same five questions, so you type the same five answers every day."),
      h2("DMs should start the conversation, not carry it"),
      p("The goal isn’t to stop talking to people. It’s to stop doing the parts a page does better: explaining what’s included, what it costs, who it’s for and how to pay. Keep yourself for the conversations that actually need you."),
      h2("Step 1: Write down the five questions"),
      p("Scroll back through your last 20 sales conversations. Write down every question people asked before they paid. You’ll see the same handful again and again: How much is it? How long does it take? Is it for beginners? What if I miss a call? Do you do payment plans?"),
      h2("Step 2: Answer them on a page"),
      p("Those questions are your sales page. Answer each one plainly, in the order people ask them, on the page your bio link points to. Add the price. Add proof from people who asked the same questions and bought anyway."),
      h2("Step 3: Let people pay without asking"),
      p("If the only way to buy is “DM me”, the only way to buy is to wait for you. Put a checkout or a booking link on the page so people who’ve already decided can just go. Stripe, Kajabi, a Cal.com booking: whatever fits how you sell."),
      h2("Step 4: Change what you send in DMs"),
      p("When someone asks “how much?”, reply like a person, then send the page: “It’s $1,200 for 12 weeks. Everything’s here, including what people got out of it. Happy to answer anything it doesn’t cover.” The page does the explaining. You do the reassuring."),
      h2("Step 5: Follow up automatically"),
      p("Most people won’t buy the day they see your offer. A short email sequence for people who download your freebie, or start checkout and stop, keeps them warm without you remembering who to chase. If you sell from Instagram, a comment-keyword flow can send the page link the moment someone asks."),
      h2("What changes"),
      p("You’ll still get DMs. They’ll just be better ones: people who’ve read the page, seen the price and want to talk about fit. Those are the conversations worth your time."),
      p("And the people who never wanted to talk at all can finally just buy."),
    ],
  },
];

export const postHref = (slug: string) => `/blog/${slug}`;

/** Rough reading time at 220 words a minute. */
export function readMinutes(post: Post) {
  const words = post.body
    .flatMap((b) => ("text" in b ? [b.text] : b.type === "table" ? b.rows.flat() : b.items))
    .join(" ")
    .replace(/\]\([^)]*\)/g, "]")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
