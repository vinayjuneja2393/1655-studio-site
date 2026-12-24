import { clip, count, quote } from "./check-site";
import type { Page } from "./fetch-page";
import type { Facts } from "./read-page";
import { parseRobots } from "./robots";
import type { Check, Group } from "./types";

// The SEO and AEO checker: can search engines and AI tools open the page, can they tell what it's about, and is
// there something they could quote. Each crawler is checked under its own name, because they do different jobs.

type Side = { status: number; body: string; type: string } | null;
export type Sides = { robots: Side; sitemap: Side; llms: Side };

/** The crawlers that decide whether a page can show up in an answer. */
const SEARCH_BOTS = [
  { agent: "OAI-SearchBot", name: "ChatGPT" },
  { agent: "Claude-SearchBot", name: "Claude" },
  { agent: "PerplexityBot", name: "Perplexity" },
];
/** These collect pages to train AI models. Blocking them doesn't take a page out of search or answers. */
const TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"];

const WHO = /^(Organization|LocalBusiness|ProfessionalService|Person|Corporation|EducationalOrganization|OnlineBusiness|Store|MedicalBusiness|HealthAndBeautyBusiness|ProfilePage|.*Business|.*Service)$/;

const list = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

export function checkSeo(page: Page, f: Facts, sides: Sides): Group[] {
  return [
    { title: "Can they open it?", checks: opening(page, f, sides) },
    { title: "Do they know what it’s about?", checks: meaning(page, f) },
    { title: "Is there something to quote?", checks: quoting(f, sides) },
  ];
}

function opening(page: Page, f: Facts, { robots, sitemap }: Sides): Check[] {
  // A missing robots.txt means everything is allowed. A server error means Google may hold off for a while.
  const readable = robots && robots.status >= 200 && robots.status < 300 && !/html/i.test(robots.type) ? robots.body : "";
  const rules = parseRobots(readable);
  const path = page.url.pathname + page.url.search;
  const header = String(page.headers["x-robots-tag"] ?? "").toLowerCase();
  const hidden = /\b(noindex|none)\b/.test(f.robots) || /\b(noindex|none)\b/.test(header);

  const index: Check = hidden
    ? {
        state: "fix",
        title: "This page is hidden from Google",
        found: "It has a “noindex” setting, which tells search engines to leave it out.",
        fix: "If you want people to find it, switch on search indexing for this page in your builder’s settings.",
      }
    : { state: "pass", title: "This page is allowed in search results", found: "There’s no “noindex” setting telling search engines to leave it out." };

  const engines = [
    { agent: "Googlebot", name: "Google" },
    { agent: "Bingbot", name: "Bing" },
  ].filter((b) => !rules.allows(b.agent, path));
  const search: Check =
    robots && robots.status >= 500
      ? {
          state: "fix",
          title: "Your robots.txt gives an error",
          found: `It answered with error ${robots.status}. Google can stop crawling a site until this file works.`,
          fix: "Ask your host why /robots.txt fails, or publish a simple one.",
        }
      : engines.length
        ? {
            state: "fix",
            title: `${list(engines.map((e) => e.name))} can’t read this page`,
            found: "Your robots.txt file tells them to stay out.",
            fix: "Remove the Disallow line that covers this page.",
          }
        : { state: "pass", title: "Google and Bing are allowed in", found: readable ? "Your robots.txt lets both read this page." : "You have no robots.txt, which means everyone is allowed." };

  const shut = SEARCH_BOTS.filter((b) => !rules.allows(b.agent, path));
  const answers: Check = shut.length
    ? {
        state: "fix",
        title: `${list(shut.map((b) => b.name))} can’t use this page in answers`,
        found: `Your robots.txt blocks ${list(shut.map((b) => b.agent))}.`,
        fix: "Allow them if you want to be found there. They fetch pages for search and answers, not for training.",
      }
    : { state: "pass", title: "ChatGPT, Claude and Perplexity are allowed in", found: `${readable ? "Your robots.txt lets in" : "You have no robots.txt, so nothing stops"} the crawlers they use for search: ${list(SEARCH_BOTS.map((b) => b.agent))}.` };

  const words: Check =
    f.words < 60
      ? {
          state: "fix",
          title: "The page is nearly empty until scripts run",
          found: `I could read ${count(f.words, "word")}. Google runs scripts, but many AI crawlers don’t, so they see a blank page.`,
          fix: "Ask whoever built it to send the text with the page (server rendering).",
        }
      : f.words < 200
        ? {
            state: "look",
            title: "There isn’t much to read",
            found: `I could read about ${f.words} words. That’s thin for a page you want found.`,
            fix: "Answer the questions people ask before they buy: who it’s for, what’s included, how long it takes and what it costs.",
          }
        : { state: "pass", title: "Your words can be read without scripts", found: `About ${f.words.toLocaleString("en-US")} words arrive with the page, so AI crawlers can read them too.` };

  const map = sitemap && sitemap.status === 200 && /<(urlset|sitemapindex)[\s>]/i.test(sitemap.body);
  const sitemapCheck: Check = map
    ? { state: "pass", title: "You have a sitemap", found: "It gives search engines a list of your pages." }
    : {
        state: "look",
        title: "I couldn’t find a sitemap",
        found: "There’s none in robots.txt or at /sitemap.xml. A small site can do without, but new pages get found faster with one.",
        fix: "Most builders make one for you. Check the setting is on, then add it in Google Search Console.",
      };

  const kept = TRAINING_BOTS.filter((a) => !rules.allows(a, path));
  const training: Check = {
    state: "info",
    title: "AI training is your choice",
    found: kept.length
      ? `You block ${list(kept)}. That’s fine: it keeps your words out of training without taking you out of search.`
      : `You let in ${list(TRAINING_BOTS)}. Blocking them keeps your words out of training and won’t take you out of search.`,
  };

  return [index, search, answers, words, sitemapCheck, training];
}

function meaning(page: Page, f: Facts): Check[] {
  const t = f.title;
  const title: Check = !t
    ? { state: "fix", title: "Your page has no title", found: "The title is the blue line people click in Google.", fix: "Write one that says what the page is and who it’s for, in about 60 characters." }
    : t.length > 70
      ? { state: "look", title: "Your title will get cut off", found: `${quote(t, 80)} is ${t.length} characters. Google shows about 60.`, fix: "Put the important words first and cut the rest." }
      : t.length < 15 || /^(home|homepage|untitled|welcome|my site|index)\b/i.test(t)
        ? { state: "fix", title: "Your title doesn’t say much", found: `It’s ${quote(t)}. Nobody searches for that.`, fix: "Add what you do and who it’s for, like “Strength coaching for new mums”." }
        : { state: "pass", title: "Your title is a good length", found: `It’s ${quote(t, 80)}.` };

  const d = f.description;
  const description: Check = !d
    ? { state: "fix", title: "There’s no description for search results", found: "Google will pick a bit of your page to show instead.", fix: "Write one or two sentences, up to about 155 characters: what you get, who it’s for and the price if you can." }
    : d.length > 180
      ? { state: "look", title: "Your description will get cut off", found: `It’s ${d.length} characters. Google shows about 155.`, fix: "Put the reason to click in the first sentence." }
      : d.length < 50
        ? { state: "look", title: "Your description is short", found: `It’s ${quote(d)}.`, fix: "Use the space: what you get, who it’s for and the price if you can." }
        : { state: "pass", title: "You have a description for search results", found: `${quote(d, 170)}` };

  const h1 = f.headings.filter((h) => h.level === 1);
  const headline: Check = !h1.length
    ? { state: "fix", title: "The page has no main heading", found: "There’s no H1, so nothing is marked as the main point of the page.", fix: "Set your headline as the H1, and put the words people search for in it." }
    : h1.length > 1
      ? { state: "look", title: "The page has more than one main heading", found: `I found ${h1.length}, starting with ${quote(h1[0].text, 50)} and ${quote(h1[1].text, 50)}.`, fix: "Keep the one that says what the page is about and make the others H2." }
      : { state: "pass", title: "The page has one main heading", found: `It’s ${quote(h1[0].text)}.` };

  return [title, description, headline, canonicalCheck(page, f), shareCheck(f)];
}

function canonicalCheck(page: Page, f: Facts): Check {
  if (!f.canonical)
    return {
      state: "look",
      title: "The page doesn’t name its main address",
      found: "If the same page opens at two addresses, search engines have to guess which one counts.",
      fix: "Add a canonical link to the page itself. Most builders do this once your own domain is connected.",
    };
  const same = (u: URL) => `${u.hostname.replace(/^www\./, "")}${u.pathname.replace(/\/$/, "")}`.toLowerCase();
  let target: URL | null = null;
  try {
    target = new URL(f.canonical, page.url);
  } catch {
    // Handled with the mismatch below.
  }
  return target && same(target) === same(page.url)
    ? { state: "pass", title: "The page names its main address", found: "Its canonical link points to itself, so there’s no confusion about copies." }
    : {
        state: "fix",
        title: "The page sends search engines somewhere else",
        found: `Its canonical link points to ${quote(target ? target.href : f.canonical, 80)}, so Google may show that page instead of this one.`,
        fix: "If this page should be found, point its canonical link at itself.",
      };
}

const shareCheck = (f: Facts): Check =>
  f.shareImage
    ? { state: "pass", title: "Shared links show a picture", found: "There’s an image set for WhatsApp, LinkedIn, X and the rest." }
    : {
        state: "look",
        title: "Shared links have no picture",
        found: "When someone posts your link, it shows up as plain text. This doesn’t change your ranking, but fewer people will tap it.",
        fix: "Add a share image (1200 by 630) in the page’s settings.",
      };

function quoting(f: Facts, { llms }: Sides): Check[] {
  const who = f.schema.types.filter((t) => WHO.test(t));
  const identity: Check = f.schema.broken
    ? {
        state: "fix",
        title: "Some of your structured data is broken",
        found: `${count(f.schema.broken, "block")} can’t be read, so search engines will ignore ${f.schema.broken === 1 ? "it" : "them"}.`,
        fix: "Paste the page into Google’s Rich Results Test to see the line that breaks.",
      }
    : who.length
      ? { state: "pass", title: "Your page says who’s behind it", found: `It has structured data for ${clip(list(who.slice(0, 3)), 60)}.` }
      : {
          state: "fix",
          title: "Your page doesn’t say who’s behind it",
          found: f.schema.types.length
            ? `It has structured data (${clip(list(f.schema.types.slice(0, 3)), 60)}), but nothing about you or your business.`
            : "There’s no structured data, the hidden labels that tell search engines what a page is about.",
          fix: "Add Organization or Person data with your name, what you do and links to your profiles.",
        };

  const asked = f.headings.filter((h) => h.level > 1 && /\?\s*$/.test(h.text));
  const buttons = f.buttons.filter((b) => /\?\s*$/.test(b.name));
  const first = asked[0]?.text ?? buttons[0]?.name;
  const questions: Check = first
    ? { state: "pass", title: "You answer questions people ask", found: `For example, ${quote(first, 80)}. Give the answer in the first sentence under it.` }
    : {
        state: "look",
        title: "None of your headings are questions",
        found: "People ask AI tools full questions, like “How much does a business coach cost?”",
        fix: "Turn three or four headings into questions your buyers ask, and answer each one in the first sentence.",
      };

  const numbers = f.text.match(/[$€£₹]\s?\d+(?:[,.]\d+)*[KMB]?|\b\d+(?:\.\d+)?(?:%|[ -](?:weeks?|days?|months?|hours?|minutes?|years?|clients?|people|sessions?|calls?|pages?)\b)/g) ?? [];
  const facts: Check =
    new Set(numbers.map((n) => n.toLowerCase())).size >= 3
      ? { state: "pass", title: "There are clear facts to quote", found: `Things like ${list([...new Set(numbers.map((n) => n.trim()))].slice(0, 3).map((n) => quote(n, 24)))}.` }
      : {
          state: "look",
          title: "There are few clear facts to quote",
          found: "I found hardly any prices, lengths or amounts.",
          fix: "Say it in numbers where they’re true: the price, how many weeks, how many calls.",
        };

  const hasLlms = llms && llms.status === 200 && !/html/i.test(llms.type) && llms.body.trim();
  const file: Check = {
    state: "info",
    title: hasLlms ? "You have an llms.txt file" : "You don’t have an llms.txt file, and that’s fine",
    found: "Google says it doesn’t use this file for search, so it isn’t part of your score.",
  };

  return [identity, questions, facts, file];
}
