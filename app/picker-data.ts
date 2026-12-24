// Prices come from each platform's own pricing page. When one changes, change it here and move PRICES_CHECKED.
// Sources: framer.com/pricing, webflow.com/pricing, kajabi.com/pricing, netlify.com/pricing.

export const PRICES_CHECKED = "December 24, 2026";

export type PlatformId = "framer" | "webflow" | "astro" | "kajabi";

export type Platform = {
  id: PlatformId;
  name: string;
  best: string;
  price: string;
  editing: string;
  catch: string;
  url: string;
};

export const PLATFORMS: Platform[] = [
  {
    id: "framer",
    name: "Framer",
    best: "A site that looks custom, goes live fast and is easy to keep up to date.",
    price: "$10 or $30 a month, billed yearly. $20 a month for each extra editor.",
    editing: "Easy. You click the words on the page and type.",
    catch: "The $10 plan stops at 30 pages. Courses and memberships need another tool.",
    url: "https://www.framer.com/pricing",
  },
  {
    id: "webflow",
    name: "Webflow",
    best: "Sites with lots of content, like a big blog, case studies or listings.",
    price: "$25 a month with a blog, $15 without one, billed yearly.",
    editing: "Fine for words and posts. Changing the layout takes some learning.",
    catch: "More to learn than Framer, so small changes to the design often need help.",
    url: "https://webflow.com/pricing",
  },
  {
    id: "astro",
    name: "Astro",
    best: "Very fast sites that you own completely, built in code.",
    price: "Astro is free. Hosting can be free too, for example on Netlify.",
    editing: "Hard on your own. The words live in code unless an editor like Sanity is added.",
    catch: "You need a developer for most changes.",
    url: "https://docs.astro.build/en/concepts/why-astro/",
  },
  {
    id: "kajabi",
    name: "Kajabi",
    best: "Selling courses, coaching or a membership, with the emails and checkout built in.",
    price: "From $143 a month billed yearly, or $179 month to month.",
    editing: "Easy, inside its own templates.",
    catch: "A lot to pay if all you need is a website, and the design has limits.",
    url: "https://www.kajabi.com/pricing",
  },
];

export const TABLE_HEAD = ["Platform", "Price", "Changing it yourself", "Watch out for"];

type Option = {
  label: string;
  points: Record<PlatformId, number>;
  /** Why this answer counts for a platform. Shown only for the one that wins. */
  why: Partial<Record<PlatformId, string>>;
};

export type Question = { id: string; q: string; options: Option[] };

export const QUESTIONS: Question[] = [
  {
    id: "job",
    q: "What’s the site’s main job?",
    options: [
      {
        label: "Get me calls and enquiries",
        points: { framer: 3, webflow: 2, astro: 2, kajabi: 0 },
        why: {
          framer: "You want calls, and Framer makes a clear, good-looking page quick to build and change.",
          webflow: "You want calls, and Webflow handles forms and landing pages well.",
          astro: "You want calls, and a fast page keeps people from leaving before it loads.",
        },
      },
      {
        label: "Sell a course, program or membership",
        points: { framer: 1, webflow: 1, astro: 0, kajabi: 4 },
        why: {
          framer: "Your sales page can live on Framer and send buyers to your checkout.",
          webflow: "Your sales page can live on Webflow and send buyers to your checkout.",
          astro: "Your sales page can be built in Astro and send buyers to your checkout.",
          kajabi: "You sell a program, and Kajabi has the lessons, checkout and emails in one place.",
        },
      },
      {
        label: "Get found on Google with articles",
        points: { framer: 2, webflow: 4, astro: 4, kajabi: 0 },
        why: {
          framer: "You’ll publish articles, and Framer has a simple blog built in.",
          webflow: "You’ll publish articles, and Webflow is made for keeping a lot of them in order.",
          astro: "Astro was made for sites full of content, and its pages load very fast.",
        },
      },
      {
        label: "Go live fast with one strong page",
        points: { framer: 4, webflow: 1, astro: 1, kajabi: 0 },
        why: {
          framer: "You want one page live soon, and that’s what Framer is quickest at.",
          webflow: "One page is simple enough to go live quickly on Webflow.",
          astro: "One page is a small job, even in code.",
        },
      },
    ],
  },
  {
    id: "members",
    q: "Do people need to log in for lessons or a community?",
    options: [
      {
        label: "Yes, and I need a place for it",
        points: { framer: -3, webflow: -3, astro: -4, kajabi: 8 },
        why: { kajabi: "Your members need somewhere to log in, and the other three don’t come with that." },
      },
      {
        label: "Yes, but it’s already on Skool, Teachable or similar",
        points: { framer: 2, webflow: 2, astro: 1, kajabi: -4 },
        why: {
          framer: "Your lessons already have a home, so you only need the site around them.",
          webflow: "Your lessons already have a home, so you only need the site around them.",
          astro: "Your lessons already have a home, so you only need the site around them.",
        },
      },
      { label: "No", points: { framer: 1, webflow: 1, astro: 1, kajabi: -5 }, why: {} },
    ],
  },
  {
    id: "edits",
    q: "Who’ll change the words after launch?",
    options: [
      {
        label: "Me, and I’m not technical",
        points: { framer: 4, webflow: 1, astro: -4, kajabi: 3 },
        why: {
          framer: "You’ll edit it yourself, and in Framer you click the words and type.",
          webflow: "You can change words and posts yourself, with a bit of practice.",
          kajabi: "You’ll edit it yourself, and Kajabi’s templates are made for that.",
        },
      },
      {
        label: "A few of us",
        points: { framer: 2, webflow: 3, astro: -2, kajabi: 2 },
        why: {
          framer: "A few of you can edit it. Each extra editor is $20 a month.",
          webflow: "A few of you will work on it, and Webflow has roles for that on its paid workspaces.",
          kajabi: "Kajabi’s first plan includes two team logins.",
        },
      },
      {
        label: "A developer, or someone I pay",
        points: { framer: 1, webflow: 2, astro: 4, kajabi: 0 },
        why: {
          framer: "Whoever you pay can make changes in minutes.",
          webflow: "Whoever you pay gets full control over the layout.",
          astro: "Someone technical will look after it, so you get the speed without the hard part.",
          kajabi: "Whoever you pay can look after the site and the course in one login.",
        },
      },
    ],
  },
  {
    id: "budget",
    q: "What can you pay for the platform each month?",
    options: [
      {
        label: "As little as possible",
        points: { framer: 2, webflow: 0, astro: 4, kajabi: -5 },
        why: {
          framer: "It starts at $10 a month.",
          webflow: "It starts at $15 a month, or $25 with a blog.",
          astro: "The software is free and hosting can be too.",
        },
      },
      {
        label: "Up to about $30",
        points: { framer: 3, webflow: 3, astro: 2, kajabi: -5 },
        why: {
          framer: "Both of its main plans fit your budget.",
          webflow: "The plan with a blog is $25, so it fits your budget.",
          astro: "It costs less than your budget.",
        },
      },
      {
        label: "$150 or more, if it replaces other tools",
        points: { framer: 0, webflow: 0, astro: 0, kajabi: 3 },
        why: { kajabi: "Your budget covers it, and it can replace your email, checkout and course tools." },
      },
    ],
  },
  {
    id: "size",
    q: "How big will it be in a year?",
    options: [
      {
        label: "Ten pages or fewer",
        points: { framer: 3, webflow: 1, astro: 1, kajabi: 1 },
        why: {
          framer: "Ten pages fits its cheapest plan.",
          webflow: "Ten pages is well inside its limits.",
          astro: "Ten pages is quick to build and costs almost nothing to run.",
          kajabi: "A small site around your program is all Kajabi needs to do.",
        },
      },
      {
        label: "A new post most weeks",
        points: { framer: 2, webflow: 3, astro: 2, kajabi: 0 },
        why: {
          framer: "A post a week is no problem for its built-in blog.",
          webflow: "A post a week is what its editor is good at.",
          astro: "A post a week is easy once an editor is connected.",
        },
      },
      {
        label: "Hundreds of entries, like listings or resources",
        points: { framer: 0, webflow: 5, astro: 4, kajabi: -2 },
        why: {
          framer: "Hundreds of entries fit, though you may need the $30 plan.",
          webflow: "You’ll have hundreds of entries, and that’s where Webflow is strongest.",
          astro: "Astro stays fast with hundreds of pages.",
        },
      },
    ],
  },
];

export type Picks = Record<string, number | undefined>;

/** Best first. Ties keep the order of PLATFORMS, so the list never jumps around for no reason. */
export function rank(picks: Picks) {
  const score = (id: PlatformId) =>
    QUESTIONS.reduce((sum, q) => {
      const pick = picks[q.id];
      return pick === undefined ? sum : sum + q.options[pick].points[id];
    }, 0);
  return PLATFORMS.map((p) => ({ platform: p, score: score(p.id) })).sort((a, b) => b.score - a.score);
}

/** The reasons behind the winner, in the order the questions were asked. */
export const reasons = (id: PlatformId, picks: Picks) =>
  QUESTIONS.flatMap((q) => {
    const pick = picks[q.id];
    const why = pick === undefined ? undefined : q.options[pick].why[id];
    return why ? [why] : [];
  });

/** A second opinion for answers that pull against each other. */
export function caution(id: PlatformId, picks: Picks): string | null {
  if (id === "kajabi" && (picks.budget === 0 || picks.budget === 1))
    return "Kajabi costs more than you wanted to pay. A cheaper way: keep the lessons on Skool, from $9 a month plus a fee on each sale, and put a Framer page in front of it.";
  if (id === "astro" && picks.edits === 0)
    return "You said you’ll edit it yourself. On Astro you’d need an editor like Sanity set up first, or you’ll be asking a developer for every change.";
  if (id !== "kajabi" && picks.members === 0)
    return `${PLATFORMS.find((p) => p.id === id)?.name} doesn’t come with a members’ area, so you’d add one with a tool like Skool or Teachable.`;
  return null;
}
