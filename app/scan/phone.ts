import type { Check, State } from "./types";

// Google's phone test (PageSpeed Insights, which runs Lighthouse). It opens the page on a simulated mid-range
// phone, so unlike our own checks it can see colours, tap targets and real loading.
// Thresholds are Google's own: https://web.dev/articles/vitals and Lighthouse's scoring guide.

/** On once the key is in Vercel and the site has been deployed again. Pages only mention the test when it's on. */
export const PHONE_TEST = Boolean(process.env.PAGESPEED_API_KEY);

type Audit = { score?: number | null; numericValue?: number; details?: { items?: unknown[] } };
export type LighthouseResult = {
  categories?: { performance?: { score?: number | null } };
  audits?: Record<string, Audit | undefined>;
  runtimeError?: { code?: string };
};

export type PhoneReport = { score: number; checks: Check[] };

const grade = (value: number, good: number, poor: number): State => (value <= good ? "pass" : value <= poor ? "look" : "fix");
const seconds = (ms: number) => {
  const s = (ms / 1000).toFixed(1);
  return `${s} ${s === "1.0" ? "second" : "seconds"}`;
};

/** null when Google couldn't score the page. */
export function readPhone(result: LighthouseResult | undefined): PhoneReport | null {
  const raw = result?.categories?.performance?.score;
  if (!result || typeof raw !== "number" || (result.runtimeError?.code && result.runtimeError.code !== "NO_ERROR")) return null;
  const score = Math.round(raw * 100);
  const audit = (id: string) => result.audits?.[id];
  const value = (id: string) => audit(id)?.numericValue;
  const checks: Check[] = [];

  checks.push(
    score >= 90
      ? { state: "pass", title: "Your page is fast on a phone", found: `Google scores it ${score} out of 100. Anything from 90 up is good.` }
      : score >= 50
        ? { state: "look", title: "Your page could be faster on a phone", found: `Google scores it ${score} out of 100. Anything from 90 up is good.`, fix: "Start with your biggest photo or video on the first screen, then remove scripts you don’t use." }
        : { state: "fix", title: "Your page is slow on a phone", found: `Google scores it ${score} out of 100. Under 50 is poor.`, fix: "Start with your biggest photo or video on the first screen, then remove scripts you don’t use." },
  );

  const main = value("largest-contentful-paint");
  if (main !== undefined) {
    const state = grade(main, 2500, 4000);
    checks.push({
      state,
      title: state === "pass" ? "The main part shows quickly" : "The main part takes a while to show",
      found: `The biggest thing on the first screen appears after ${seconds(main)}. Google wants 2.5 or less.`,
      ...(state !== "pass" && { fix: "Make that photo, video or headline lighter. Save photos as WebP or AVIF, at the size they’re shown." }),
    });
  }

  const frozen = value("total-blocking-time");
  if (frozen !== undefined) {
    const state = grade(frozen, 200, 600);
    checks.push({
      state,
      title: state === "pass" ? "Taps should respond straight away" : "Taps may not respond at first",
      found: state === "pass" ? "The page hardly freezes while it loads." : `The page is frozen for about ${seconds(frozen)} in total while it loads.`,
      ...(state !== "pass" && { fix: "Remove chat boxes, trackers and widgets you don’t need. Each one adds to the wait." }),
    });
  }

  const shift = value("cumulative-layout-shift");
  if (shift !== undefined) {
    const state = grade(shift, 0.1, 0.25);
    checks.push({
      state,
      title: state === "pass" ? "The page stays still while it loads" : "The page jumps while it loads",
      found: state === "pass" ? "Nothing important moves once it’s on screen." : "Things move after they appear, so people can tap the wrong button.",
      ...(state !== "pass" && { fix: "Give photos, videos and banners a fixed size, so the page keeps their place." }),
    });
  }

  // These two are only pushed when Google really ran them (score 0 or 1). "Doesn't apply" comes back as null.
  const seen = (id: string, good: Check, bad: (n: number) => Check) => {
    const a = audit(id);
    if (typeof a?.score !== "number") return;
    checks.push(a.score >= 1 ? good : bad(a.details?.items?.length ?? 0));
  };
  seen(
    "color-contrast",
    { state: "pass", title: "Your text is easy to read", found: "Google found enough contrast between your words and what’s behind them." },
    (n) => ({
      state: "fix",
      title: "Some text is hard to read",
      found: `${n ? `Google found ${n} ${n === 1 ? "place" : "places"} where the words are` : "Google found words that are"} too close in colour to the background.`,
      fix: "Make the text darker or the background lighter. Pale grey on white is the usual one.",
    }),
  );
  seen(
    "target-size",
    { state: "pass", title: "Buttons are big enough to tap", found: "Google found enough room around your links and buttons." },
    (n) => ({
      state: "fix",
      title: "Some buttons are too small to tap",
      found: `${n ? `${n} ${n === 1 ? "link or button is" : "links and buttons are"}` : "Some links and buttons are"} too small for a thumb, or too close to the next one.`,
      fix: "Make them at least 44 pixels tall, with some space between them.",
    }),
  );

  return { score, checks };
}
