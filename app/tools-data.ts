// The free tools. The tools page, menus, sitemap, share cards, schema and llms files all read from here.

export type Tool = {
  slug: string;
  path: string;
  name: string;
  /** One line for lists and menus. */
  short: string;
  seoTitle: string;
  seoDescription: string;
  /** Headline split into masked lines; the last one is pink. */
  headline: string[];
  lede: string;
};

export const PICKER: Tool = {
  slug: "platform-picker",
  path: "/tools/platform-picker",
  name: "Website platform picker",
  short: "Framer, Webflow, Astro or Kajabi? Five questions rank them for you.",
  seoTitle: "Framer, Webflow, Astro or Kajabi? Platform picker",
  seoDescription:
    "Answer five questions and see Framer, Webflow, Astro and Kajabi ranked for your business, with real monthly prices and how easy each one is to edit. No email.",
  headline: ["Pick your", "platform."],
  lede: "Five questions rank Framer, Webflow, Astro and Kajabi for the site you need. You’ll see what each one costs a month and how you’d change the words yourself. No email.",
};

export const ANALYZER: Tool = {
  slug: "website-analyzer",
  path: "/tools/website-analyzer",
  name: "Website analyzer",
  short: "Paste a link. See what confuses buyers, what’s hard to use and what slows it down.",
  seoTitle: "Free website analyzer: clarity, accessibility, speed",
  seoDescription:
    "Paste your website link and get a plain list of fixes: first screen, price, proof, accessibility and loading. Free, takes a few seconds, no email.",
  headline: ["Check your", "website."],
  lede: "Paste your link. In a few seconds you’ll see what a buyer might miss, what’s hard to use and what slows the page down, with a fix for each one. No email.",
};

export const SEO_CHECKER: Tool = {
  slug: "seo-checker",
  path: "/tools/seo-checker",
  name: "SEO and AEO checker",
  short: "Paste a link. See if Google, ChatGPT, Claude and Perplexity can read it.",
  seoTitle: "Free SEO and AEO checker for Google and AI search",
  seoDescription:
    "Paste a page and see if Google, ChatGPT, Claude and Perplexity are allowed to read it, and what to fix so they understand it. Free, no email.",
  headline: ["Can AI", "find you?"],
  lede: "Paste a page. You’ll see if Google, ChatGPT, Claude and Perplexity are allowed to read it, whether they can tell what it’s about, and what to fix first. No email.",
};

export const TOOLS_PAGE = {
  path: "/tools",
  topic: "Free website tools",
  seoTitle: "Free website tools",
  seoDescription:
    "Four free tools for your website: a platform picker, a website analyzer, an SEO and AEO checker and a bio link audit. No account and no email.",
  headline: ["Check it", "yourself."],
  lede: "Four free tools to find out what your website needs. No account and no email. You keep the results either way.",
};

export const SITE_TOOLS = [PICKER, ANALYZER, SEO_CHECKER];

/** Every free tool, with the bio link audit that was here first. */
export const ALL_TOOLS = [
  ...SITE_TOOLS.map(({ name, short, path }) => ({ name, short, path })),
  { name: "Bio link audit", short: "Eight yes-or-no questions from your post to your checkout, with a fix plan to download.", path: "/check" },
];
