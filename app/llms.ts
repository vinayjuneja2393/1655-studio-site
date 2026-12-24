import { POSTS, type Block } from "./blog-data";
import { COACH_PAGE } from "./coach-page-data";
import { FAQ } from "./faq";
import { CARE, CONCEPTS, PLANS, PLANS_SUMMARY, TEARDOWN, TOOLS, WEEKS, WEEKS_NOTE, money, months, plain } from "./home-data";
import { CAL_URL, CONTRA_URL, EMAIL, INSTAGRAM_URL, LABS, LINKEDIN_URL, SITE_URL, X_URL } from "./links";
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
    `- [Home](${SITE_URL}/): what 1655 does, concept work, plans and prices, how a project runs week by week, FAQ and contact.`,
    `  - [Pricing](${SITE_URL}/#pricing): ${PLANS_SUMMARY}`,
    `- [About](${SITE_URL}/about): who runs 1655, where it’s based, who it’s for and what it costs.`,
    `- [${COACH_PAGE.topic}](${SITE_URL}${COACH_PAGE.path}): ${COACH_PAGE.seoDescription}`,
    `- [Services](${SITE_URL}/services): the four services, alone or combined.`,
    ...SERVICES.map((sv) => `  - [${sv.name}](${SITE_URL}/services/${sv.slug}): ${sv.short}`),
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
  ["## Contact", "", `- Book a call: ${CAL_URL}`, `- X: ${X_URL}`, `- Instagram: ${INSTAGRAM_URL}`, `- LinkedIn: ${LINKEDIN_URL}`, `- Contra: ${CONTRA_URL}`, `- Email: ${EMAIL}`].join("\n");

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
    `${PLANS_SUMMARY} Prices in US dollars. Every plan is shaped on a short call around what the client sells.`,
    "",
    ...PLANS.flatMap((p) => [
      `### ${p.name}: ${money(p.price)} (founder rate ${money(p.founder)})`,
      "",
      `${p.line} ${p.time}.`,
      "",
      ...(p.base ? [`- Everything in ${p.base}`] : []),
      ...p.get.map((x) => `- ${plain(x)}`),
      ...(p.ai ? [`- AI tools, set up free: ${plain(p.ai.join("; "))}`] : []),
      `- ${months(p.care)} of Care free after launch, then ${money(CARE.price)} a month if you want to keep it`,
      "",
    ]),
    `### Care: ${money(CARE.price)} a month, after the free months in each plan`,
    "",
    CARE.text,
    "",
    `### ${TEARDOWN.name}: ${money(TEARDOWN.price)} (the one smaller way in, not a plan)`,
    "",
    `${TEARDOWN.text} ${TEARDOWN.credit} ${TEARDOWN.vsFree} Paid in full by payment link, no call needed. Start at ${SITE_URL}/#start-smaller.`,
    "",
    `## ${COACH_PAGE.topic}`,
    "",
    COACH_PAGE.lede,
    "",
    "What’s on it:",
    ...COACH_PAGE.pages.map((x) => `- **${x.title}.** ${x.text}`),
    "",
    ...COACH_PAGE.kinds.flatMap((x) => [`**${x.title}.** ${x.text}`, ""]),
    ...COACH_PAGE.faq.flatMap((f) => [`**${f.q}** ${f.a}`, ""]),
    "## Services",
    "",
    "Every plan is built from these.",
    "",
    ...SERVICES.flatMap((sv) => [
      `### ${sv.name}`,
      "",
      sv.lede,
      "",
      `**${sv.cost.title}**`,
      ...sv.cost.plans.map(({ plan, what }) => `- ${plan.name}, ${money(plan.founder)} founder rate, regularly ${money(plan.price)}: ${what}. ${plan.time}.`),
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
    "## How a project runs, week by week",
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
