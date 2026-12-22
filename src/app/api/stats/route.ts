import { getStats } from "@/lib/posts";
import { clientIp, consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";
import type { Stats } from "@/lib/types";

export const dynamic = "force-dynamic";

const cache = globalThis as unknown as { statsCache?: { at: number; stats: Stats } };

export async function GET(request: Request) {
  const limited = await consumeRateLimit(`stats:${clientIp(request)}`, 40, 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const hit = cache.statsCache;
  if (hit && Date.now() - hit.at < 5000) {
    return Response.json(hit.stats, { headers: { "cache-control": "no-store" } });
  }
  const stats = await getStats();
  cache.statsCache = { at: Date.now(), stats };
  return Response.json(stats, { headers: { "cache-control": "no-store" } });
}
