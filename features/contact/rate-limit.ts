/**
 * Fixed-window rate limiter held in memory.
 *
 * Limitation: memory is per server instance. On Cloudflare Workers each
 * isolate has its own window, so this is a speed bump, not a guarantee.
 * Replace the store with Cloudflare KV or a WAF rate-limiting rule before
 * enabling the form in production (see README, "Contact form").
 */
export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return function allow(key: string, now: number = Date.now()): boolean {
    const entry = hits.get(key);
    if (!entry || now >= entry.resetAt) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      if (hits.size > 5000) {
        for (const [k, v] of hits) if (now >= v.resetAt) hits.delete(k);
      }
      return true;
    }
    entry.count += 1;
    return entry.count <= limit;
  };
}
