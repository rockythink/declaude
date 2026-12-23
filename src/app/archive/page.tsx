import Link from "next/link";
import { headers } from "next/headers";
import { JsonLd } from "@/components/JsonLd";
import { LIMITS } from "@/lib/constants";
import { listPosts } from "@/lib/posts";
import { absoluteUrl, getRequestLang, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.min(100000, Math.max(1, parseInt((await searchParams).page || "1", 10) || 1));
  return pageMetadata({
    path: page > 1 ? `/archive?page=${page}` : "/archive",
    title: { zh: "旧帖存档", en: "Past posts" },
    description: {
      zh: "DeClaude 旧帖只读存档。站内不再接受新帖，讨论请到 𝕏。",
      en: "Read-only archive of past DeClaude posts. New discussion continues on X.",
    },
  });
}

export default async function Archive({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const zh = (await headers()).get("x-declaude-lang") === "zh";
  const lang = await getRequestLang();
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
          url: absoluteUrl(page > 1 ? `/archive?page=${page}` : "/archive", lang === "zh" ? "zh" : undefined),
          inLanguage: lang,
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
      <h1>{zh ? "旧帖存档" : "Past posts"}</h1>
      <Link href="/#join">{zh ? "存档只读，去 𝕏 继续讨论" : "Read-only archive. Join us on X"} ↗</Link>
      {visible.map((post) => (
        <p key={post.id} className="slip-body">
          <Link href={`/p/${post.id}`}>{post.author} · {post.body.slice(0, 180)} ↗</Link>
        </p>
      ))}
      {page > 1 && <Link href={`?page=${page - 1}`}>← {zh ? "上一页" : "Previous"} </Link>}
      {posts.length === LIMITS.feedPageSize && <Link href={`?page=${page + 1}`}>{zh ? "下一页" : "Next"} →</Link>}
    </section>
  );
}
