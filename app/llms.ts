import { FAQ } from "./faq";
import { OUTCOMES, PROCESS, TOOLS } from "./home-data";
import { CAL_URL, LABS, SITE_URL, X_URL } from "./links";
import { STEPS } from "./path-check-data";

// Plain-text views of the site for AI crawlers, built from the same data the pages render,
// so the answers an engine reads here always match what a visitor sees.

const SUMMARY =
  "1655 Studio is a system studio for creators, coaches and consultants who already sell a named offer. It writes the offer, designs and builds the home base (the page a bio link points to), and sets up checkout and email follow-up, so buyers can go from content to payment without waiting on DMs. Founded and run by Vinay Juneja, based in India, working remotely with clients mostly in the US.";

const pages = () =>
  [
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): what 1655 does, who it is for, FAQ and contact.`,
    `- [Sales Path Check](${SITE_URL}/check): a free 8-question self-audit of the path from a social post to checkout, with a downloadable step-by-step fix plan (PDF). No email required.`,
    `- [AI Labs](${SITE_URL}/labs): browser tools built at 1655.`,
    ...LABS.map((l) => `  - [${l.name}](${SITE_URL}/labs/${l.slug}): ${l.blurb}.`),
    `- [Full text for AI tools](${SITE_URL}/llms-full.txt): every FAQ answer and every Sales Path Check fix plan.`,
  ].join("\n");

const contact = () =>
  ["## Contact", "", `- Book a call: ${CAL_URL}`, `- X: ${X_URL}`, "- Email: uxvinayj@gmail.com"].join("\n");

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
    ...FAQ.map((f) => `- **${f.q}** ${f.a}`),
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
    "## What you get",
    "",
    "Shown as outcomes; each plan is quoted at a fixed price on a short call.",
    "",
    ...OUTCOMES.flatMap((o) => [`### ${o.name}`, "", o.outcome, "", ...o.includes.map((x) => `- ${x}`), ""]),
    "## How it works",
    "",
    ...PROCESS.flatMap((p, i) => [`${i + 1}. **${p.title}** (${p.time}). ${p.text}`]),
    "",
    "## Works with",
    "",
    TOOLS.join(", ") + ".",
    "",
    "## Frequently asked questions",
    "",
    ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Sales Path Check: the eight questions and their fixes",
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
