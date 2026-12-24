import { getLocale } from "@/lib/locale-server";
import { JsonLd } from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { PostThread } from "@/components/PostThread";
import { getPost, listReplies } from "@/lib/posts";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id, null);
  if (!post) {
    return pageMetadata({
      path: `/p/${id}`,
      title: { zh: "帖子不存在", en: "Post not found" },
      description: {
        zh: "这张帖不存在，或者已经被移除。",
        en: "This post does not exist or has been removed.",
      },
      index: false,
      follow: true,
    });
  }
  const excerpt = post.body.replace(/\s+/g, " ").slice(0, 80);
  return pageMetadata({
    path: `/p/${id}`,
    title: excerpt,
    index: !post.pinned,
    description: {
      zh: `${post.author} 在 DeClaude 旧帖存档中的记录：${post.body.replace(/\s+/g, " ").slice(0, 140)}`,
      en: `${post.author} in the DeClaude past-posts archive: ${post.body.replace(/\s+/g, " ").slice(0, 140)}`,
    },
    type: "article",
    poster: `post-${id}`,
  });
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const { locale } = await getLocale();
  const post = await getPost(id, null);
  if (!post) notFound();
  const replies = await listReplies(id, null);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DiscussionForumPosting",
          headline: post.body.replace(/\s+/g, " ").slice(0, 110),
          articleBody: post.body,
          datePublished: post.createdAt,
          inLanguage: locale,
          author: { "@type": "Person", name: post.author },
          url: absoluteUrl(`/p/${post.id}`, locale),
          commentCount: replies.length,
        }}
      />
      <PostThread initialPost={post} initialReplies={replies} />
    </>
  );
}
