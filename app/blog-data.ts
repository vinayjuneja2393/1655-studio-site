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
  updated: string;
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
    title: "Should your bio link go straight to your offer?",
    description: "A link list can work for a mixed audience. Here’s when a single offer page makes it easier for someone to book or buy.",
    date: "2026-12-01",
    updated: "2026-12-12",
    cover: ["9 buttons.", "1 buyer."],
    tone: "pink",
    body: [
      p("Imagine you’ve just watched a coach show three exercises you can do on a lunch break. She says her 12-week program is in her bio. You tap. The first link says “Join the family.” The second says “My favorites.” The third says “Start here.”"),
      p("Which one takes you to the workouts?"),
      p("That’s the test I use for a bio link. Read the last sentence of the post, then open the link. Can you finish the thing the post invited you to do?"),
      h2("Keep the link list when the jobs are different"),
      p("A podcast host might send listeners to the latest episode, a sponsor discount or a live show. Those are three different errands. A short list with clear labels serves them well."),
      p("A coach with one program has a different problem. If the last ten posts all invite people to the same program, that program deserves the first screen."),
      h2("Give the program its own front door"),
      p("Here’s how I’d set up the lunch-break coach’s page. The program and price are examples."),
      ul(
        "Headline — Get three strength sessions into your workweek.",
        "Offer — Lunch Break Strength. Twelve weeks of 30-minute workouts with a Friday form check.",
        "Price — $1,200 for the full program.",
        "Button — Apply for coaching.",
        "Under the button — Tell me about your schedule and the equipment you have."
      ),
      p("The reader can now check the two things that mattered in the reel. Can I fit this into lunch? Can I do it with what I own? A sample week below the button answers the next question."),
      h2("Where do the other links go?"),
      p("Keep the free workout below the program for people who want to try a session. Put the podcast and press inquiries in the footer. If you’re promoting an event for a week, give that event a clearly named link and remove it when registration closes."),
      h2("Test the next tap"),
      p("Send the original reel to someone who hasn’t seen the page. Ask them to find the program price and start an application on their phone. Stay quiet. The first label they hesitate over is the first one I’d rewrite."),
      p("After the change, compare completed applications with visits from your bio over similar weeks. A tap on the first button is useful. A finished application tells you someone made it through."),
    ],
  },
  {
    slug: "sales-page-first-screen",
    title: "What belongs at the top of a sales page?",
    description: "Open your page on a phone. Can buyers tell who it’s for, what changes and how to start? Run these six checks before they scroll.",
    date: "2026-12-01",
    updated: "2026-12-12",
    cover: ["One screen.", "Six checks."],
    tone: "yellow",
    body: [
      p("Open your sales page on your phone. Cover the logo with your thumb. Could a stranger tell what they can buy from you?"),
      p("A first screen has a small job. It should give the right person a reason to read the next one. Here’s how I’d do that for a consultant selling a six-week hiring sprint."),
      h2("Start with a line a buyer would recognize"),
      p("“Build a world-class team” could belong to a recruiter, a leadership course or a job board. Try this instead."),
      p("“Hiring your first designer? Leave the interview knowing what to look for.”"),
      p("Now the founder can picture the moment the offer helps with. The next line can do the explaining."),
      p("“In six weeks, we’ll write the role, build your interview scorecard and review your first shortlist together.”"),
      h2("Check six things before you scroll"),
      ol(
        "Who’s reading? A founder hiring a first designer.",
        "What decision gets easier? Choosing who moves to the next round.",
        "What will they get? A job description, a scorecard and a reviewed shortlist.",
        "What will it take? Six weeks together, starting at $3,000 in this example.",
        "What can they inspect? A sample scorecard with one interview question and a scoring guide.",
        "What happens on tap? “Book a 20-minute fit call” opens the calendar."
      ),
      p("Those six answers can fit into a headline, two short lines, a sample link and one button. They don’t need six boxes."),
      h2("Make room by moving four things"),
      ul(
        "Move the founder story next to the section on who runs the sprint.",
        "Put the full schedule under the short description.",
        "Keep one relevant example near the offer and move the gallery below it.",
        "Move newsletter signup to the end, where it gives readers another way to stay in touch."
      ),
      h2("Try the screenshot test"),
      p("Take a screenshot before scrolling. Send it to someone who might buy the service. Ask what they think they’ll get, how much time it takes and where the button goes."),
      p("If they say “recruiting agency,” the first line needs work. If they expect to pay $3,000 when they tap, the button needs work. Change the line that caused the misunderstanding and ask someone else."),
    ],
  },
  {
    slug: "sell-without-dms",
    title: "How to sell without repeating yourself in DMs",
    description: "Take the five questions you answer most often and turn them into a page where buyers can check the fit, see the price and pay.",
    date: "2026-12-01",
    updated: "2026-12-12",
    cover: ["Seen", "at 2:14am."],
    tone: "coral",
    body: [
      p("“Can I join if I miss the live calls?”"),
      p("If that message comes in once, answer it. If you’ve typed the same answer five times this week, you’ve found a missing sentence on your sales page."),
      p("Here’s how I’d turn a crowded inbox into a shorter route to enrollment for a creator running a live writing workshop."),
      h2("1. Pull the questions out of your inbox"),
      p("Read your last 20 sales conversations. Copy the questions into a private note and strip out names and personal details. Group questions that need the same answer."),
      p("For the workshop, the five headings might be timing, feedback, experience, recordings and price. Keep the wording buyers actually use."),
      h2("2. Put each answer where the doubt starts"),
      p("A recording policy belongs beside the schedule. The price belongs beside what the fee covers. Here’s a worked example."),
      ul(
        "Timing — We meet Tuesdays at 6 p.m. Eastern for four weeks.",
        "Recordings — Miss a call? Watch the replay the next day.",
        "Feedback — Send one draft each Friday for written notes.",
        "Experience — Bring an idea. You can write your first draft in class.",
        "Price — $450 covers all four calls, replays and draft reviews."
      ),
      h2("3. Make the button finish the job"),
      p("For a workshop anyone can join, “Reserve my seat — $450” should open checkout for that workshop. If you select participants first, use “Apply for a seat” and explain when you’ll reply."),
      h2("4. Write the message that follows payment"),
      p("Try this for the workshop. “You’re in. Add Tuesday’s call to your calendar here. Bring one idea for an essay. I’ll send the replay on Wednesday.” Add the actual calendar link, then run a test purchase and open the email on your phone."),
      h2("5. Keep a human reply for the hard question"),
      p("When someone asks about recordings, send a direct link to the schedule. When they ask whether the group can help with a specific manuscript, read the context and reply yourself."),
      p("After a week, look at the questions you still get. If five more people ask about replays, check whether the schedule is easy to find on a phone before adding another FAQ."),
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
