import { getXStats } from "@/lib/x-stats";
import { emptyXStats, type XStats } from "@/lib/x-stats-shared";
import { clientIp, consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const cache = globalThis as unknown as { xStatsCache?: { at: number; stats: XStats } };
const CACHE_MS = 15_000;

export async function GET(request: Request) {
  try {
    const limited = await consumeRateLimit(`x-stats:${clientIp(request)}`, 40, 60 * 1000);
    if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);
  } catch {
    /* Rate-limit storage may be unavailable in local or unconfigured environments. */
  }

  const hit = cache.xStatsCache;
  if (hit && Date.now() - hit.at < CACHE_MS) {
    return Response.json(hit.stats, { headers: { "cache-control": "no-store" } });
  }

  try {
    const stats = await getXStats();
    cache.xStatsCache = { at: Date.now(), stats };
    return Response.json(stats, { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json(emptyXStats(false), { headers: { "cache-control": "no-store" } });
  }
}
