import type { Page } from "./fetch-page";
import type { Facts } from "./read-page";
import type { Check, Group } from "./types";

// The website analyzer: what a buyer meets first, whether everyone can use the page, and what slows it down.
// Every check reports something that really is (or isn't) in the page's code, and says "look" when code alone can't settle it.

export const clip = (text: string, max = 90) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);
export const quote = (text: string, max?: number) => `“${clip(text, max)}”`;
export const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const wordsIn = (text: string) => text.split(/\s+/).filter(Boolean).length;

const ACTION =
  /\b(book|buy|start|get|join|apply|shop|order|schedule|enrol|enroll|sign up|contact|call|download|subscribe|try|reserve|register|request|work with|let.?s talk|hire|talk to|see (plans|pricing)|add to)\b/i;
const VAGUE = /^(click here|here|read more|learn more|more|find out more|see more|this|link|go|submit|discover more|view more|explore)[\s.!→>»-]*$/i;
// "$201K" and "$2M+" are results people boast about, not prices.
const PRICE = /(?:[$€£₹]|\b(?:USD|EUR|GBP|AED|INR|CAD|AUD))\s?\d+(?:[,.]\d+)*(?![\d,.]*\s?(?:[KMB]\b|k\b|\+|million|thousand|[–-]\s?\d+(?:[,.]\d+)*\s?[KMk]\b))|\b\d+(?:[,.]\d+)*\s?(?:USD|EUR|GBP|AED|€|£)/g;
/** The first amount small enough to be an offer. Six-figure sums on these pages are client results. */
const findPrice = (text: string) => text.match(PRICE)?.find((x) => { const n = Number(x.replace(/[^\d.]/g, "")); return n >= 5 && n < 30_000; });
const PRICE_WORD = /\b(pricing|prices?|investment|plans|packages|rates|fees)\b/i;
/** A link to a pricing page: a short name, or an address that ends in one. A blog post about prices is neither. */
const isPriceLink = (l: { href: string; name: string }) => {
  const path = l.href.split(/[?]/)[0].toLowerCase();
  if (/\/(blog|article|articles|post|posts|news|journal|insights)\//.test(path)) return false;
  return (wordsIn(l.name) <= 4 && PRICE_WORD.test(l.name)) || /[/#](pricing|prices?|investment|plans|packages|rates|fees)\/?$/.test(path);
};
const PROOF = /testimonial|what (?:my |our )?clients say|client (?:love|words|stories|results|wins)|success stor|case stud|kind words|reviews\b|rated \d|worked with/i;

export function checkSite(page: Page, f: Facts): Group[] {
  return [
    { title: "What a buyer sees first", checks: firstScreen(f) },
    { title: "What helps them decide", checks: deciding(f) },
    { title: "Can everyone use it?", checks: access(f) },
    { title: "Phones and speed", checks: speed(page, f) },
  ];
}

function firstScreen(f: Facts): Check[] {
  const h1 = f.headings.filter((h) => h.level === 1);
  const main = h1[0]?.text ?? "";
  const length = wordsIn(main);
  const headline: Check = !main
    ? {
        state: "fix",
        title: "Your page has no main headline",
        found: "Nothing on the page is marked as the main headline (an H1).",
        fix: "Write one line that says who you help and what they get, and set it as the H1.",
      }
    : length > 16
      ? {
          state: "look",
          title: "Your headline is long",
          found: `${quote(main)} is ${length} words.`,
          fix: "Cut it to 12 words or so. Move the rest into the line below it.",
        }
      : length < 3
        ? {
            state: "look",
            title: "Your headline may not say enough",
            found: `Your main headline is ${quote(main)}.`,
            fix: "Say who you help and what they get, so a stranger understands it without scrolling.",
          }
        : { state: "pass", title: "You have a clear main headline", found: `It says ${quote(main)}. Would a stranger know who it’s for?` };

  const actions = [...f.links, ...f.buttons].filter((x) => ACTION.test(x.name) && wordsIn(x.name) <= 8).sort((a, b) => a.at - b.at);
  const first = actions[0];
  const button: Check = !first
    ? {
        state: "fix",
        title: "There’s no clear next step",
        found: "I couldn’t find a button or link that asks people to book, buy, join or get in touch.",
        fix: "Add one main button near the top that says what happens next, like “Book a call”.",
      }
    : first.at > 180
      ? {
          state: "look",
          title: "Your first button comes late",
          found: `People read about ${Math.round(first.at / 10) * 10} words before they reach ${quote(first.name, 40)}.`,
          fix: "Put your main button on the first screen, then repeat it further down.",
        }
      : { state: "pass", title: "The next step is near the top", found: `The first one people reach is ${quote(first.name, 40)}.` };

  const vague = [...f.links, ...f.buttons].filter((x) => VAGUE.test(x.name));
  const wording: Check =
    vague.length >= 2
      ? {
          state: "look",
          title: "Some links don’t say where they go",
          found: `${count(vague.length, "link")} just ${vague.length === 1 ? "says" : "say"} something like ${quote(vague[0].name, 30)}.`,
          fix: "Name what’s behind each one, like “See the program” or “Read Maria’s story”.",
        }
      : { state: "pass", title: "Your links say where they go", found: "I didn’t find a pile of “click here” or “learn more” links." };

  return [headline, button, wording];
}

function deciding(f: Facts): Check[] {
  const price = findPrice(f.text);
  const priceLink = f.links.find(isPriceLink);
  const cost: Check = price
    ? { state: "pass", title: "People can see a price", found: `I found ${quote(price.trim(), 20)} on the page. Check it’s the price of your main offer.` }
    : priceLink
      ? { state: "pass", title: "People can find your prices", found: `There’s no price here, but ${quote(priceLink.name || priceLink.href, 40)} should take them there.` }
      : {
          state: "fix",
          title: "There’s no price, or a link to one",
          found: "I found no price on this page and no link to a pricing page.",
          fix: "Show a price or a starting point. “From $1,500” is enough, and it saves you a DM.",
        };

  const reviewData = f.schema.types.some((t) => /review|rating/i.test(t));
  const heading = f.headings.find((h) => PROOF.test(h.text));
  const mention = f.text.match(PROOF)?.[0];
  const proof: Check =
    heading || f.quotes || reviewData
      ? {
          state: "pass",
          title: "There’s proof from other people",
          found: heading ? `The section ${quote(heading.text, 60)} looks like proof.` : f.quotes ? `I found ${count(f.quotes, "quote")} on the page.` : "Your page has review data in its code.",
        }
      : mention
        ? {
            state: "look",
            title: "Your proof is hard to spot",
            found: `The page mentions ${quote(mention, 40)}, but no section is set up as reviews or quotes.`,
            fix: "Put one real result near the top, with a name and a face, if the client agrees.",
          }
        : {
            state: "look",
            title: "I couldn’t find any proof",
            found: "I saw no quotes, reviews or client stories. If yours are pictures of messages, I can’t read those.",
            fix: "Add one or two client quotes as real text, with names, close to your first button.",
          };

  const ways = f.links.filter(
    (l) =>
      /^(mailto:|tel:)|cal\.com|calendly|acuity|wa\.me|tidycal|savvycal|tally\.so|typeform|\/(contact|connect|book|apply|get-in-touch|inquir)/i.test(l.href) ||
      /\b(contact|message|get in touch|connect with me|apply now|book a|say h(i|ello))\b/i.test(l.name),
  );
  const way = ways.find((l) => /book|call|contact|email|apply|chat|talk|message|connect|@/i.test(l.name)) ?? ways[0];
  const contact: Check = way
    ? { state: "pass", title: "People can reach you", found: `${quote(way.name || way.href, 40)} lets them book or write to you.` }
    : f.fields.some((x) => x.kind === "email" || x.kind === "textarea")
      ? { state: "pass", title: "People can reach you", found: "There’s a form on the page." }
      : {
          state: "fix",
          title: "I couldn’t find a way to reach you",
          found: "There’s no email link, booking link, contact page or form in the page’s code.",
          fix: "Add a booking link or a short form. Some buyers have one question before they pay.",
        };

  return [cost, proof, contact];
}

function access(f: Facts): Check[] {
  const undescribed = f.images.filter((i) => !i.described).length;
  const images: Check = !f.images.length
    ? { state: "info", title: "No images to check", found: "I found no images in the page’s code." }
    : undescribed
      ? {
          state: "fix",
          title: "Some images have no description",
          found: `${undescribed} of ${count(f.images.length, "image")} ${undescribed === 1 ? "has" : "have"} no alt text, so a screen reader may read out a file name or skip ${undescribed === 1 ? "it" : "them"}.`,
          fix: "Describe what each image shows. If it’s only decoration, leave the alt text empty on purpose.",
        }
      : { state: "pass", title: "Your images have alt text", found: f.images.length === 1 ? "The one image is described or marked as decoration." : `All ${f.images.length} are described or marked as decoration.` };

  const nameless = f.links.filter((l) => !l.name && l.href).length + f.buttons.filter((b) => !b.name).length;
  const controls: Check = nameless
    ? {
        state: "fix",
        title: "Some links or buttons have no name",
        found: `${count(nameless, "link or button", "links and buttons")} ${nameless === 1 ? "has" : "have"} no words, so a screen reader can’t say what ${nameless === 1 ? "it does" : "they do"}. Icons are the usual cause.`,
        fix: "Give each one a label (an aria-label), like “Instagram” or “Open menu”.",
      }
    : { state: "pass", title: "Your links and buttons have names", found: "Each one says what it is, even the icons." };

  const bare = f.fields.filter((x) => !x.labelled).length;
  const forms: Check = !f.fields.length
    ? { state: "info", title: "No form to check", found: "There’s no form in the page’s code. A form that loads later won’t show up here." }
    : bare
      ? {
          state: "fix",
          title: "Some form boxes have no label",
          found: `${bare} of ${count(f.fields.length, "form box", "form boxes")} ${bare === 1 ? "has" : "have"} no label. Grey hint text disappears as soon as someone types.`,
          fix: "Add a visible label to each box, like “Your email”.",
        }
      : { state: "pass", title: "Your form is labelled", found: `${f.fields.length === 1 ? "The one box has" : `All ${f.fields.length} boxes have`} a label.` };

  const lang: Check = f.lang
    ? { state: "pass", title: "Your page says which language it’s in", found: `It’s set to ${quote(f.lang, 12)}, so screen readers and translators get it right.` }
    : {
        state: "fix",
        title: "Your page doesn’t say which language it’s in",
        found: "Screen readers have to guess how to pronounce it.",
        fix: "Set the site language in your builder’s settings, or add lang=\"en\" to the html tag.",
      };

  const levels = f.headings.map((h) => h.level);
  const jump = levels.findIndex((l, i) => i > 0 && l - levels[i - 1] > 1);
  const order: Check =
    jump > 0
      ? {
          state: "look",
          title: "Your headings skip a level",
          found: `${quote(f.headings[jump].text, 50)} jumps from H${levels[jump - 1]} to H${levels[jump]}. People using a screen reader move around by headings.`,
          fix: "Use H2 for each section and H3 inside it. Change the size with styling, not the heading level.",
        }
      : { state: "pass", title: "Your headings are in order", found: levels.length ? `${count(levels.length, "heading")}, and no level is skipped.` : "There are no headings to get out of order." };

  return [images, controls, forms, lang, order];
}

function speed(page: Page, f: Facts): Check[] {
  const locked = /user-scalable\s*=\s*(no|0)/.test(f.viewport) || Number(/maximum-scale\s*=\s*([\d.]+)/.exec(f.viewport)?.[1] ?? 9) < 2;
  const phone: Check = !/width\s*=/.test(f.viewport)
    ? {
        state: "fix",
        title: "Your page isn’t set up for phones",
        found: "The setting that fits a page to a phone screen (the viewport tag) is missing.",
        fix: "Add it in your builder, or ask whoever built the site. Without it, phones show a tiny desktop page.",
      }
    : locked
      ? {
          state: "fix",
          title: "People can’t zoom in",
          found: "Your page tells phones to block zooming, which shuts out anyone who needs bigger text.",
          fix: "Take out maximum-scale and user-scalable from the viewport tag.",
        }
      : { state: "pass", title: "Your page is set up for phones", found: "It fits the screen, and people can still zoom in." };

  const secs = (page.wait / 1000).toFixed(1);
  const wait: Check =
    page.wait > 1800
      ? {
          state: "fix",
          title: "Your site is slow to answer",
          found: `It took ${secs} seconds to send anything back. Google calls anything under 0.8 good.`,
          fix: "Ask your host about caching, or move to a faster one. Run this twice, as the first visit can be slower.",
        }
      : page.wait > 800
        ? {
            state: "look",
            title: "Your site could answer faster",
            found: `It took ${secs} seconds to send anything back. Google calls anything under 0.8 good.`,
            fix: "Run it again first, as one slow answer can be bad luck. If it stays slow, ask your host about caching.",
          }
        : { state: "pass", title: "Your site answers quickly", found: `It started sending the page in ${secs} seconds.` };

  const scripts: Check =
    f.blocking.length > 2
      ? {
          state: "fix",
          title: "Scripts hold up your page",
          found: `${f.blocking.length} scripts have to load before anything shows. One is ${quote(fileName(f.blocking[0], page.url), 50)}.`,
          fix: "Set them to load later (defer or async), and remove the ones you no longer use.",
        }
      : f.blocking.length
        ? {
            state: "look",
            title: `${count(f.blocking.length, "script")} ${f.blocking.length === 1 ? "loads" : "load"} before your page shows`,
            found: `${quote(fileName(f.blocking[0], page.url), 50)} holds up the first screen a little.`,
            fix: "If it isn’t needed straight away, set it to load later (defer or async).",
          }
        : { state: "pass", title: "No scripts hold up your page", found: "People don’t wait for scripts before they see something." };

  const lazy = f.images.filter((i) => i.lazy).length;
  const images: Check =
    f.images.length > 8 && !lazy
      ? {
          state: "look",
          title: "Every image loads at once",
          found: `None of your ${f.images.length} images wait until someone scrolls to them.`,
          fix: "Turn on lazy loading for images below the first screen.",
        }
      : { state: "pass", title: "Images aren’t all loading at once", found: lazy ? `${lazy} of ${count(f.images.length, "image")} ${lazy === 1 ? "waits" : "wait"} until someone scrolls down.` : "There are few enough that it doesn’t matter." };

  const secure: Check =
    page.url.protocol === "https:"
      ? { state: "pass", title: "The connection is secure", found: "Your page opens on https, so browsers won’t warn people away." }
      : {
          state: "fix",
          title: "The connection isn’t secure",
          found: "Your page opens on http. Browsers show a “Not secure” warning next to it.",
          fix: "Turn on SSL with your host or builder. It’s usually free.",
        };

  return [phone, wait, scripts, images, secure];
}

function fileName(src: string, base: URL) {
  try {
    const url = new URL(src, base);
    return url.host === base.host ? url.pathname.split("/").at(-1) || url.pathname : url.host;
  } catch {
    return src;
  }
}
