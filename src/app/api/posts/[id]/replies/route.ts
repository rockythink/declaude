import { requireUser } from "@/lib/auth";
import { jsonError, readJson, rejectCrossSite } from "@/lib/http";
import { createReply } from "@/lib/posts";
import { consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { normalizeBody, validateReplyBody } from "@/lib/validate";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: Ctx) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const user = await requireUser(request);
  if (user instanceof Response) return user;

  const limited = await consumeRateLimit(`reply:${user.id}`, 20, 10 * 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const body = await readJson(request);
  if (!body) return jsonError("请求格式不正确", 400);

  const text = normalizeBody(body.body);
  const textError = validateReplyBody(text);
  if (textError) return jsonError(textError, 400);

  const { id } = await context.params;
  const replyId = await createReply({ userId: user.id, postId: id, body: text });
  if (!replyId) return jsonError("帖子不存在", 404);
  return Response.json({ id: replyId }, { status: 201 });
}
