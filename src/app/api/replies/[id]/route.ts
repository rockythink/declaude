import { requireUser } from "@/lib/auth";
import { jsonError, rejectCrossSite } from "@/lib/http";
import { deleteOwnReply } from "@/lib/posts";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function DELETE(request: Request, context: Ctx) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const user = await requireUser(request);
  if (user instanceof Response) return user;

  const { id } = await context.params;
  const ok = await deleteOwnReply(id, user.id);
  if (!ok) return jsonError("只能删除自己的回复", 403);
  return Response.json({ ok: true });
}
