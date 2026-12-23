import { timingSafeEqual } from "node:crypto";
import { clientIp, consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { checkBatch, staleLinks } from "@/lib/x-index";
import { jsonError, readJson } from "@/lib/http";

export const maxDuration = 30;

export async function POST(request: Request) {
  const auth = request.headers.get("authorization");
  const key = process.env.X_IMPORT_TOKEN;
  const expected = Buffer.from("Bearer " + (key || ""));
  if (auth !== null && (!key || Buffer.byteLength(auth) !== expected.length ||
    !timingSafeEqual(Buffer.from(auth), expected))) return jsonError("unauthorized", 401);
  const batch = auth !== null;
  if (request.headers.get("sec-fetch-site") === "cross-site") return jsonError("cross_site", 403);
  if (Number(request.headers.get("content-length")) > 16384) return jsonError("too_large", 413);
  const body = await readJson(request);
  const urls = body?.urls;
  const refresh = body?.refresh === true;
  if (!refresh && (!Array.isArray(urls) || urls.length < 1 || urls.length > (batch ? 12 : 1))) {
    return jsonError(batch ? "expected_1_to_12_urls" : "expected_single_url", 400);
  }
  const rate = await consumeRateLimit(batch ? "x:bot" : "x:single:" + clientIp(request), batch ? 120 : 12, 3600000);
  if (!rate.ok) return rateLimitResponse(rate.retryAfterSec);
  const results = await checkBatch(refresh ? await staleLinks(batch ? 12 : 1) : urls as unknown[]);
  return Response.json({ results }, { headers: { "cache-control": "no-store" } });
}
