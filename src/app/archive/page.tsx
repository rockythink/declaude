import Link from "next/link";
import { headers } from "next/headers";
import { LIMITS } from "@/lib/constants";
import { listPosts } from "@/lib/posts";

export default async function Archive({ searchParams }: { searchParams: Promise<{page?: string}> }) {
  const zh = (await headers()).get("x-declaude-lang") === "zh";
  const page = Math.min(100000, Math.max(1, parseInt((await searchParams).page || "1", 10) || 1));
  const posts = await listPosts({ viewerId: null, sort: "newest", tag: null, offset: (page - 1) * LIMITS.feedPageSize });
  return <section className="editorial-page">
    <h1>{zh ? "旧帖存档" : "Past posts"}</h1>
    <Link href="/#join">{zh ? "存档只读，去 𝕏 继续讨论" : "Read-only archive. Join us on X"} ↗</Link>
    {posts.filter(post => !post.pinned).map(post => <p key={post.id} className="slip-body">
      <Link href={`/p/${post.id}`}>{post.author} · {post.body.slice(0, 180)} ↗</Link>
    </p>)}
    {page > 1 && <Link href={`?page=${page-1}`}>← {zh ? "上一页" : "Previous"} </Link>}
    {posts.length === LIMITS.feedPageSize && <Link href={`?page=${page+1}`}>{zh ? "下一页" : "Next"} →</Link>}
  </section>;
}
