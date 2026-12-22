import { requireUser } from "@/lib/auth";
import { jsonError, readJson, rejectCrossSite } from "@/lib/http";
import { toggleReaction } from "@/lib/posts";
import { consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { isReactionKind } from "@/lib/validate";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: Ctx) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const user = await requireUser(request);
  if (user instanceof Response) return user;

  const limited = await consumeRateLimit(`react:${user.id}`, 80, 10 * 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const body = await readJson(request);
  if (!body || !isReactionKind(body.kind)) return jsonError("反应无效", 400);

  const { id } = await context.params;
  const result = await toggleReaction(id, user.id, body.kind);
  if (!result) return jsonError("帖子不存在", 404);
  return Response.json(result);
}
