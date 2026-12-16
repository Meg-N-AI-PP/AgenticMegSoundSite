/**
 * Fixed-window in-memory rate limiter.
 *
 * Good enough for a single instance and as defence in depth. For multi-instance
 * hosting, replace the Map with a shared store (e.g. Azure Cache for Redis) or
 * enforce limits at the edge (Azure Front Door / WAF).
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, { count: number; resetAt: number }>()

  return function check(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
    // Opportunistic cleanup to bound memory.
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k)
    }
    const entry = hits.get(key)
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs })
      return { allowed: true, retryAfterSec: 0 }
    }
    entry.count += 1
    if (entry.count > limit) {
      return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) }
    }
    return { allowed: true, retryAfterSec: 0 }
  }
}
