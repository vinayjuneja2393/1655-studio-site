const WINDOW_MS = 10 * 60 * 1000;

/**
 * Allows each visitor a number of requests per ten minutes. Best effort: counts live per server instance,
 * which is enough to stop one person from hammering a route.
 */
export function rateLimit(perWindow: number) {
  const hits = new Map<string, { count: number; reset: number }>();
  return (req: Request) => {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const now = Date.now();
    if (hits.size > 5000) for (const [key, entry] of hits) if (entry.reset < now) hits.delete(key);
    const entry = hits.get(ip);
    if (!entry || entry.reset < now) {
      hits.set(ip, { count: 1, reset: now + WINDOW_MS });
      return false;
    }
    entry.count += 1;
    return entry.count > perWindow;
  };
}
