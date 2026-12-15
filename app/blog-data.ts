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
  body: Block[];
};

const p = (text: string): Block => ({ type: "p", text });
const h2 = (text: string): Block => ({ type: "h2", text });
const ul = (...items: string[]): Block => ({ type: "ul", items });
const ol = (...items: string[]): Block => ({ type: "ol", items });
const table = (head: string[], ...rows: string[][]): Block => ({ type: "table", head, rows });

export const POSTS: Post[] = [
  {
    slug: "how-much-does-a-sales-page-cost",
    title: "How much does a sales page cost for a coaching program in 2026?",
    description:
      "Copy alone is usually quoted at $1,500 to $15,000 or more, and design is often extra. Here’s what each price buys, and when not to hire anyone.",
    date: "2026-12-15",
    cover: ["The price,", "in writing."],
    tone: "yellow",
    body: [
      p("I sell sales pages, so I have a side in this. That’s why every number below links to where it came from. They’re asking prices, mostly from companies that sell copywriting or teach it, not a neutral survey."),
      h2("What people charge"),
      table(
        ["What you’re buying", "Published price", "Source"],
        ["Copy for a short landing page", "$300 to $5,000, depending on experience", "[Mediabistro](https://www.mediabistro.com/employer/blog/trends/freelance-copywriter-rates)"],
        ["Copy for a sales page", "$1,500 to $15,000 or more", "[NewMedia](https://newmedia.com/blog/copywriting-rates)"],
        ["Copy for a long sales page", "$3,500 to $5,000 or more from a beginner, up to $25,000 or more from a top writer", "[AWAI price guide, 2025](https://www.professionalwritersalliance.com/wp-content/uploads/2025/01/State_of_the_Industry_2025.pdf)"],
        ["Landing page design", "$15 to $30 an hour", "[Upwork](https://www.upwork.com/hire/landing-pages-freelancers/)"],
        ["Copy, design and checkout together, plus a site of up to 5 pages", `${money(DEBUT.founder)} founder rate, regularly ${money(DEBUT.price)}`, "[1655, my own price](/#pricing)"],
      ),
      p("The first three rows are for words only. You still need someone to design the page, build it and connect the checkout."),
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
    title: "Linktree vs your own page: which should coaches use?",
    description:
      "If you sell a program, use your own page. It can show the offer, the price and proof before anyone has to choose a button. Linktree is fine until you have something to sell.",
    date: "2026-12-01",
    updated: "2026-12-15",
    cover: ["9 buttons.", "1 buyer."],
    tone: "pink",
    body: [
      table(
        ["", "Linktree", "Your own page"],
        ["What buyers see", "A list of buttons", "Your offer, price and proof"],
        ["Address", "linktr.ee/yourname", "yourname.com"],
        ["Cost", "Free, or [$7 to $30 a month](https://linktr.ee/s/pricing) billed yearly", "A domain, hosting and the time or money to build it"],
        ["Best when", "You have nothing to sell yet", "You sell a program, course or package"],
      ),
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
    title: "Your sales page gets 600 pixels to make the sale",
    description:
      "On a phone, people decide on the first screen. Six things it needs before anyone scrolls, and four it can drop.",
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
    title: "Stop closing sales in your DMs",
    description:
      "DMs are a good place to start a sale and a bad place to finish one. Five steps to move the selling onto a page, and keep the people who like to chat first.",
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
