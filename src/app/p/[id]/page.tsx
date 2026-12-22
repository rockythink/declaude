import { notFound } from "next/navigation";
import { PostThread } from "@/components/PostThread";
import { getCurrentUser } from "@/lib/auth";
import { getPost, listReplies } from "@/lib/posts";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const user = await getCurrentUser();
  const post = await getPost(id, user?.id ?? null);
  if (!post) notFound();
  const replies = await listReplies(id, user?.id ?? null);
  return <PostThread loggedIn={Boolean(user)} initialPost={post} initialReplies={replies} />;
}
