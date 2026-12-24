// Reads robots.txt the way the standard (RFC 9309) says crawlers should: the group that names the crawler wins
// over "*", then the longest matching path wins, and a tie goes to Allow.

type Rule = { allow: boolean; path: string };

export function parseRobots(text: string) {
  const groups: { agents: string[]; rules: Rule[] }[] = [];
  const sitemaps: string[] = [];
  let current: { agents: string[]; rules: Rule[] } | null = null;
  let namingAgents = false;

  for (const raw of text.replace(/^\uFEFF/, "").split(/\r\n|\r|\n/)) {
    const line = raw.replace(/#.*$/, "").trim();
    const colon = line.indexOf(":");
    if (colon < 0) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    if (key === "sitemap") {
      if (value) sitemaps.push(value);
    } else if (key === "user-agent") {
      if (!current || !namingAgents) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
      namingAgents = true;
    } else if (key === "allow" || key === "disallow") {
      namingAgents = false;
      // An empty Disallow means "nothing is off limits", so it adds no rule.
      if (current && value) current.rules.push({ allow: key === "allow", path: value });
    }
  }

  const matches = (pattern: string, path: string) => {
    const anchored = pattern.endsWith("$");
    const parts = (anchored ? pattern.slice(0, -1) : pattern).split("*");
    if (!path.startsWith(parts[0])) return false;
    let at = parts[0].length;
    for (let i = 1; i < parts.length; i++) {
      const last = i === parts.length - 1;
      if (last && anchored) return path.length - parts[i].length >= at && path.endsWith(parts[i]);
      const hit = path.indexOf(parts[i], at);
      if (hit < 0) return false;
      at = hit + parts[i].length;
    }
    return !anchored || at === path.length;
  };

  return {
    sitemaps,
    allows(agent: string, path: string) {
      const name = agent.toLowerCase();
      const named = groups.filter((g) => g.agents.includes(name));
      const rules = (named.length ? named : groups.filter((g) => g.agents.includes("*"))).flatMap((g) => g.rules);
      let best: Rule | null = null;
      for (const rule of rules) {
        if (!matches(rule.path, path)) continue;
        if (!best || rule.path.length > best.path.length || (rule.path.length === best.path.length && rule.allow)) best = rule;
      }
      return best ? best.allow : true;
    },
  };
}
