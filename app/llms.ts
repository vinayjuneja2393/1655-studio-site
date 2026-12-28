import { POSTS, type Block } from "./blog-data";
import { GUIDES, guideHref } from "./guides-data";
import { INDUSTRIES } from "./industries-data";
import { FAQ } from "./faq";
import { ADDONS_NOTE, ADDON_LINES, CARE, CONCEPTS, DATES, PAYMENTS, PLANS, PLAN_SUMMARY, SPRINT, TOOLS, WEEKS, WEEKS_NOTE, money, tick } from "./home-data";
import { CAL_URL, CONTRA_URL, EMAIL, INSTAGRAM_URL, LABS, LINKEDIN_URL, SITE_URL, WHATSAPP_URL, X_URL } from "./links";
import { STEPS } from "./path-check-data";
import { SERVICES } from "./services-data";
import { SITE_TOOLS, TOOLS_PAGE } from "./tools-data";

// Plain-text views of the site for AI crawlers, built from the same data the pages render,
// so the answers an engine reads here always match what a visitor sees.

const SUMMARY =
  "1655 Studio writes and builds sales pages and websites for creators, coaches and consultants who already sell a named offer. It writes the offer, designs and builds the page a bio link points to (the “home base”), and sets up checkout and email follow-up, so buyers can go from content to payment without waiting on DMs. Founded and run by Vinay Juneja, based in India, working remotely with clients mostly in the US.";

function blockText(b: Block): string[] {
  if (b.type === "h2") return [`#### ${b.text}`, ""];
  if (b.type === "h3") return [`##### ${b.text}`, ""];
  if (b.type === "p") return [b.text, ""];
  if (b.type === "quote") return [`> ${b.text}`, ""];
  if (b.type === "img") return [`Image: ${b.alt}`, ""];
  if (b.type === "table") {
    const row = (cells: string[]) => `| ${cells.join(" | ")} |`;
    return [row(b.head), row(b.head.map(() => "---")), ...b.rows.map(row), ""];
  }
  return [...b.items.map((x) => `- ${x}`), ""];
}

const pages = () =>
  [
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): what 1655 does, the plans and prices, concept work, FAQ and how to book.`,
    `  - [Pricing](${SITE_URL}/#pricing): ${PLAN_SUMMARY}`,
    `- [About](${SITE_URL}/about): who runs 1655, where it’s based, who it’s for and what it costs.`,
    `- [Who 1655 works with](${SITE_URL}/industries): one page per kind of client, with prices.`,
    ...INDUSTRIES.map((x) => `  - [${x.topic}](${SITE_URL}${x.path}): ${x.seoDescription}`),
    `- [Services](${SITE_URL}/services): the website offers, what else 1655 does and how a project runs step by step.`,
    ...SERVICES.map((sv) => `  - [${sv.name}](${SITE_URL}/services/${sv.slug}): ${sv.short}`),
    `- [Website migration guides](${SITE_URL}/guides): free steps for moving a website without losing its visitors.`,
    ...GUIDES.map((g) => `  - [${g.name}](${SITE_URL}${guideHref(g.slug)}): ${g.description}`),
    `- [Blog](${SITE_URL}/blog): practical posts on pages, offers and selling without DMs.`,
    ...POSTS.map((post) => `  - [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`),
    `- [${TOOLS_PAGE.topic}](${SITE_URL}${TOOLS_PAGE.path}): ${TOOLS_PAGE.seoDescription}`,
    ...SITE_TOOLS.map((x) => `  - [${x.name}](${SITE_URL}${x.path}): ${x.seoDescription}`),
    `- [Bio link audit](${SITE_URL}/check): a free 8-question self-audit for coaches, creators and consultants, following the path from a social post to checkout, with a downloadable step-by-step fix plan (PDF). No email required.`,
    `- [AI Labs](${SITE_URL}/labs): browser tools built at 1655.`,
    ...LABS.map((l) => `  - [${l.name}](${SITE_URL}/labs/${l.slug}): ${l.blurb}.`),
    `- [Full text for AI tools](${SITE_URL}/llms-full.txt): every FAQ answer and every bio link audit fix plan.`,
  ].join("\n");

const contact = () =>
  ["## Contact", "", `- Book a call: ${CAL_URL}`, `- WhatsApp: ${WHATSAPP_URL}`, `- Email: ${EMAIL}`, `- X: ${X_URL}`, `- Instagram: ${INSTAGRAM_URL}`, `- LinkedIn: ${LINKEDIN_URL}`, `- Contra: ${CONTRA_URL}`].join("\n");

export function llmsSummary() {
  return [
    "# 1655 Studio",
    "",
    `> ${SUMMARY}`,
    "",
    pages(),
    "",
    "## Quick answers",
    "",
    ...FAQ.map((f) => `- **${f.q}** ${f.a.replaceAll("\n\n", " ")}`),
    "",
    contact(),
    "",
  ].join("\n");
}

export function llmsFull() {
  return [
    "# 1655 Studio: full reference",
    "",
    `> ${SUMMARY}`,
    "",
    pages(),
    "",
    "## Pricing",
    "",
    `${PLAN_SUMMARY} Prices in US dollars. ${PAYMENTS}`,
    "",
    ...PLANS.flatMap((p) => [
      `### ${p.name}: early investment starts at ${money(p.price)}`,
      "",
      `${p.tagline} ${p.line}`,
      "",
      `${p.lead}:`,
      ...p.get.map((x) => `- ${tick(x)}`),
      "",
    ]),
    DATES,
    "",
    "### Add-ons, optional",
    "",
    ...ADDON_LINES.map((x) => `- ${x}`),
    "",
    ADDONS_NOTE,
    "",
    `### ${CARE.name}: ${money(CARE.price)} a month`,
    "",
    `${CARE.text} ${CARE.note}`,
    "",
    `### ${SPRINT.name}: ${money(SPRINT.price)} (the one smaller way in, not a plan)`,
    "",
    `${SPRINT.text} Live in ${SPRINT.days}. ${SPRINT.vsPlan} Start at ${SITE_URL}/#sprint.`,
    "",
    ...INDUSTRIES.flatMap((c) => [
      `## ${c.topic}`,
      "",
      c.lede,
      "",
      "What’s on it:",
      ...c.pages.map((x) => `- **${x.title}.** ${x.text}`),
      "",
      ...[...c.kinds, ...(c.care?.items ?? [])].flatMap((x) => [`**${x.title}.** ${x.text}`, ""]),
      ...c.faq.flatMap((f) => [`**${f.q}** ${f.a}`, ""]),
    ]),
    "## Services",
    "",
    "What the website and the extras are made of.",
    "",
    ...SERVICES.flatMap((sv) => [
      `### ${sv.name}`,
      "",
      sv.lede,
      "",
      `**${sv.cost.title}**`,
      ...sv.cost.rows.map(([name, price, what, time]) => `- ${name}, ${price}: ${what} When: ${time.toLowerCase()}.`),
      "",
      "Good fit if:",
      ...sv.goodFit.map((x) => `- ${x}`),
      "",
      "Not a fit if:",
      ...sv.notFit.map((x) => `- ${x}`),
      "",
      "Includes:",
      ...sv.includes.map((x) => `- **${x.title}.** ${x.text}`),
      "",
      `Works with: ${sv.platforms.join(", ")}.`,
      "",
      ...(sv.faq ?? []).flatMap((f) => [`**${f.q}** ${f.a}`, ""]),
    ]),
    "## How a project runs, step by step",
    "",
    ...WEEKS.map((w) => `- **${w.label}: ${w.title}** ${w.text} Your part: ${w.you}`),
    "",
    WEEKS_NOTE,
    "",
    "## Concept work",
    "",
    "Clearly labelled concepts, not client projects: the kinds of businesses 1655 builds for.",
    "",
    ...CONCEPTS.map((c) => `- **${c.name}** (${c.who}, ${c.offer}): ${c.brief}`),
    "",
    "## Works with",
    "",
    TOOLS.join(", ") + ".",
    "",
    "## Frequently asked questions",
    "",
    ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Blog posts",
    "",
    ...POSTS.flatMap((post) => [
      `### ${post.title}`,
      "",
      `${SITE_URL}/blog/${post.slug}`,
      "",
      ...post.body.flatMap(blockText),
    ]),
    "## Bio link audit: the eight questions and their fixes",
    "",
    "The check follows a buyer from a social post to checkout. Each “No” or “Not sure” answer adds the matching fix to the visitor’s plan.",
    "",
    ...STEPS.flatMap((s, i) => [
      `### ${i + 1}. ${s.tag}`,
      "",
      `**Question:** ${s.q}`,
      "",
      `**Fix:** ${s.fix}.`,
      "",
      `**What’s happening:** ${s.problem}`,
      "",
      `**Why it costs you:** ${s.cost}`,
      "",
      "**How to fix it:**",
      "",
      ...s.steps.map((st, k) => `${k + 1}. ${st}`),
      "",
    ]),
    contact(),
    "",
  ].join("\n");
}

export const TEXT_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "public, max-age=0, s-maxage=86400",
};
