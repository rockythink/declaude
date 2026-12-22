import { addBonks, getBonkBoard } from "@/lib/bonk";
import { jsonError, readJson, rejectCrossSite } from "@/lib/http";
import { clientIp, consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { countryFromRequest } from "@/lib/region";

export const dynamic = "force-dynamic";

export async function GET() {
  const board = await getBonkBoard();
  return Response.json(board, { headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const limited = await consumeRateLimit(`bonk:${clientIp(request)}`, 90, 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const body = await readJson(request);
  if (!body) return jsonError("请求格式不正确", 400);

  const count = typeof body.count === "number" ? body.count : Number(body.count);
  if (!Number.isInteger(count) || count < 1 || count > 30) {
    return jsonError("敲击次数无效", 400);
  }

  const timeZone = typeof body.timeZone === "string" ? body.timeZone.slice(0, 64) : "";
  const country = countryFromRequest(request, timeZone);
  const board = await addBonks(count, country);
  return Response.json(board, { headers: { "cache-control": "no-store" } });
}
