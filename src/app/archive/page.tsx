import { ShareX } from "@/components/ShareX";
import { getLocale } from "@/lib/locale-server";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LIMITS } from "@/lib/constants";
import { listPosts } from "@/lib/posts";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.min(100000, Math.max(1, parseInt((await searchParams).page || "1", 10) || 1));
  return pageMetadata({
    poster: "archive",
    path: page > 1 ? `/archive?page=${page}` : "/archive",
    title: { zh: "旧帖存档", en: "Past posts" },
    description: {
      zh: "DeClaude 旧帖只读存档。站内不再接受新帖，讨论请到 𝕏。",
      en: "Read-only archive of past DeClaude posts. New discussion continues on X.",
    },
  });
}

export default async function Archive({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { lang, locale, tr } = await getLocale();
  const zh = lang === "zh";
  const page = Math.min(100000, Math.max(1, parseInt((await searchParams).page || "1", 10) || 1));
  const posts = await listPosts({ viewerId: null, sort: "newest", tag: null, offset: (page - 1) * LIMITS.feedPageSize });
  const visible = posts.filter((post) => !post.pinned);
  return (
    <section className="editorial-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: zh ? "旧帖存档" : "Past posts",
          url: absoluteUrl(page > 1 ? `/archive?page=${page}` : "/archive", locale),
          inLanguage: locale,
          description: zh
            ? "DeClaude 旧帖只读存档。站内不再接受新帖，讨论请到 𝕏。"
            : "Read-only archive of past DeClaude posts. New discussion continues on X.",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: visible.length,
            itemListElement: visible.map((post, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/p/${post.id}`),
              name: post.author,
              description: post.body.slice(0, 180),
            })),
          },
        }}
      />
      <h1>{tr(zh ? "旧帖存档" : "Past posts")}</h1>
      <ShareX path="/archive" title={tr(zh ? "旧帖存档" : "Past posts")} />
      <Link href="/#join">{tr(zh ? "存档只读，去 𝕏 继续讨论" : "Read-only archive. Join us on X")} ↗</Link>
      {visible.map((post) => (
        <p key={post.id} className="slip-body">
          <Link href={`/p/${post.id}`}>{post.author} · {post.body.slice(0, 180)} ↗</Link>
          <ShareX path={`/p/${post.id}`} title={tr(zh ? "旧帖存档" : "Past posts")} />
        </p>
      ))}
      {page > 1 && <Link href={`?page=${page - 1}`}>← {tr(zh ? "上一页" : "Previous")} </Link>}
      {posts.length === LIMITS.feedPageSize && <Link href={`?page=${page + 1}`}>{tr(zh ? "下一页" : "Next")} →</Link>}
    </section>
  );
}
