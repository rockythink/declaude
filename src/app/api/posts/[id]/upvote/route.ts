import { requireUser } from "@/lib/auth";
import { jsonError, rejectCrossSite } from "@/lib/http";
import { toggleUpvote } from "@/lib/posts";
import { consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: Ctx) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const user = await requireUser(request);
  if (user instanceof Response) return user;

  const limited = await consumeRateLimit(`upvote:${user.id}`, 60, 10 * 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const { id } = await context.params;
  const result = await toggleUpvote(id, user.id);
  if (!result) return jsonError("帖子不存在", 404);
  return Response.json(result);
}
