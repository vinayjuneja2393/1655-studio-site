// Blog posts. Each one has its own folder under app/blog/<slug>; the text lives here so the
// index, the post page, the sitemap, the schema and llms-full.txt all read the same words.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Two short lines for the cover art. */
  cover: [string, string];
  tone: "pink" | "yellow" | "coral";
  body: Block[];
};

const p = (text: string): Block => ({ type: "p", text });
const h2 = (text: string): Block => ({ type: "h2", text });
const ul = (...items: string[]): Block => ({ type: "ul", items });
const ol = (...items: string[]): Block => ({ type: "ol", items });

export const POSTS: Post[] = [
  {
    slug: "linktree-vs-home-base",
    title: "Linktree vs a home base: where your bio link should send buyers",
    description:
      "A list of links makes buyers do the work. A home base does it for them. What the difference looks like, and when a Linktree is still fine.",
    date: "2026-12-01",
    cover: ["9 links.", "0 sales."],
    tone: "pink",
    body: [
      p("Somebody watches your reel, nods, and taps your bio link. That tap is the most valuable moment you have. They chose to leave the app to find out more about you. What they find next decides whether that interest turns into a sale or a closed tab."),
      p("For most coaches and creators, what they find is a list. Nine buttons: the podcast, the free guide, the YouTube channel, a discount code, the program, “work with me”, a newsletter, a booking link and something from 2023."),
      h2("What a list of links asks your buyer to do"),
      p("A list hands the decision back to the person least ready to make it. They don’t know which button is for them. They don’t know what the program costs, what’s in it, or whether people like them got results. So they guess, or they leave, or they DM you to ask. Every one of those DMs is a sale you now have to close by hand."),
      p("None of that is the tool’s fault. Linktree, Stan and Beacons do exactly what they say. The problem is that a list of links isn’t a page that sells."),
      h2("What a home base does instead"),
      p("A home base is one page your bio link points to. It’s built around the one or two things you actually sell, and it answers a buyer’s questions before they ask them:"),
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
    title: "The first screen of a coaching sales page: what it needs before anyone scrolls",
    description:
      "Most visitors decide on the first screen whether to keep reading. Six things that screen needs, and four it can do without.",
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
    title: "How to sell without living in your DMs",
    description:
      "DMs are a great place to start a sale and a bad place to finish one. How to move the selling onto a page without losing the people who like to talk first.",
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
    .flatMap((b) => ("text" in b ? [b.text] : b.items))
    .join(" ")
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
