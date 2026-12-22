import { rejectCrossSite, jsonError, readJson } from "@/lib/http";
import { addPollVote, getPollBoard } from "@/lib/poll";
import { isPollChoice } from "@/lib/poll-shared";
import { clientIp, consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const board = await getPollBoard();
  return Response.json(board, { headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const limited = await consumeRateLimit(`poll:${clientIp(request)}`, 8, 60 * 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const body = await readJson(request);
  if (!body || !isPollChoice(body.choice)) return jsonError("选项无效", 400);

  const board = await addPollVote(body.choice);
  return Response.json(board, { headers: { "cache-control": "no-store" } });
}
