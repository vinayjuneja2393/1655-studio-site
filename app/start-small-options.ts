// The tap options in the start-smaller form. The API route checks answers against these same lists,
// so an option renamed here is renamed in both places.

export const OTHER = "Something else";

export const SELLS: readonly string[] = [
  "Coaching",
  "A course",
  "Consulting or a service",
  "A digital product",
  "A paid community",
  OTHER,
];

export const ISSUES: readonly string[] = [
  "People ask the price in DMs, then go quiet",
  "People visit my page, then leave",
  "My page looks cheaper than what I charge",
  "Buying from me takes too many steps",
  "I only have a bio link, no real page",
  OTHER,
];

/** The picks in list order, with "Something else" swapped for what they typed in its box. */
export const describe = (picks: readonly string[], other: string) => picks.map((p) => (p === OTHER ? other : p));
