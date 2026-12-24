export type State = "pass" | "fix" | "look" | "info";

export type Check = {
  /** pass and fix count towards the score, look counts as not passed yet, info never counts. */
  state: State;
  title: string;
  /** What was on the page. */
  found: string;
  /** What to do about it. Missing when there's nothing to do. */
  fix?: string;
};

export type Group = { title: string; checks: Check[] };

export type ScanKind = "site" | "seo";

export type Report = { url: string; groups: Group[] };

export type ScanError =
  | "bad_link"
  | "not_found"
  | "too_slow"
  | "blocked"
  | "not_a_page"
  | "broken"
  | "too_big"
  | "unsafe"
  | "too_many"
  | "failed";
