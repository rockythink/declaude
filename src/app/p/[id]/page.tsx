import { notFound } from "next/navigation";
import { PostThread } from "@/components/PostThread";
import { getPost, listReplies } from "@/lib/posts";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id, null);
  if (!post) notFound();
  const replies = await listReplies(id, null);
  return <PostThread initialPost={post} initialReplies={replies} />;
}
