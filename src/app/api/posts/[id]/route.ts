import { getUserBySessionToken, readSessionToken, requireUser } from "@/lib/auth";
import { jsonError, rejectCrossSite } from "@/lib/http";
import { deleteOwnPost, getPost, listReplies } from "@/lib/posts";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: Ctx) {
  const { id } = await context.params;
  const viewer = await getUserBySessionToken(readSessionToken(request));
  const post = await getPost(id, viewer?.id ?? null);
  if (!post) return jsonError("帖子不存在", 404);
  const replies = await listReplies(id, viewer?.id ?? null);
  return Response.json({ post, replies }, { headers: { "cache-control": "no-store" } });
}

export async function DELETE(request: Request, context: Ctx) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const user = await requireUser(request);
  if (user instanceof Response) return user;

  const { id } = await context.params;
  const ok = await deleteOwnPost(id, user.id);
  if (!ok) return jsonError("只能删除自己的帖子", 403);
  return Response.json({ ok: true });
}
