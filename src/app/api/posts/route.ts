import { getUserBySessionToken, readSessionToken, requireUser } from "@/lib/auth";
import { jsonError, readJson, rejectCrossSite } from "@/lib/http";
import { createPost, listPosts, type FeedSort } from "@/lib/posts";
import { consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";
import {
  isTag,
  normalizeBody,
  parseLostCents,
  parseTag,
  parseUnusedDays,
  validatePostBody,
} from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const tagParam = url.searchParams.get("tag");
  const sortParam = url.searchParams.get("sort");
  const tag = tagParam && isTag(tagParam) ? tagParam : null;
  const sort: FeedSort = sortParam === "top" ? "top" : "newest";
  const viewer = await getUserBySessionToken(readSessionToken(request));
  const posts = await listPosts({ tag, sort, viewerId: viewer?.id ?? null });
  return Response.json({ posts }, { headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const user = await requireUser(request);
  if (user instanceof Response) return user;

  const limited = await consumeRateLimit(`post:${user.id}`, 8, 10 * 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const body = await readJson(request);
  if (!body) return jsonError("请求格式不正确", 400);

  const text = normalizeBody(body.body);
  const textError = validatePostBody(text);
  if (textError) return jsonError(textError, 400);

  const tag = parseTag(body.tag);
  if (body.tag && !tag) return jsonError("标签无效", 400);

  const lost = parseLostCents(body.lostUsd);
  if (lost.error) return jsonError(lost.error, 400);
  const unused = parseUnusedDays(body.unusedDays);
  if (unused.error) return jsonError(unused.error, 400);

  const id = await createPost({
    userId: user.id,
    body: text,
    tag,
    lostCents: lost.cents,
    unusedDays: unused.days,
  });
  return Response.json({ id }, { status: 201 });
}
