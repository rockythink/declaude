"use client";

import { ShareX } from "@/components/ShareX";
import Link from "next/link";
import { formatTime } from "@/lib/format";
import type { PostCard, ReplyCard } from "@/lib/types";
import { useLang } from "./LangProvider";
import { ReceiptCard } from "./ReceiptCard";

export function PostThread({ initialPost: post, initialReplies }: { initialPost: PostCard; initialReplies: ReplyCard[] }) {
  const { lang, tr } = useLang();
  return (
    <article className="thread">
      <Link href="/archive">{tr(lang === "zh" ? "← 旧帖存档" : "← Past posts")}</Link>
      <div className="slip">
        <div className="slip-meta">{post.author} · {formatTime(post.createdAt, lang)}</div>
        <ShareX path={`/p/${post.id}`} title={tr(lang === "zh" ? "旧帖存档" : "Past posts")} />
        <h1 className="slip-body">{post.body}</h1>
        <ReceiptCard post={post} />
      </div>
      {initialReplies.map(reply => (
        <div className="slip" key={reply.id}>
          <div className="slip-meta">{reply.author} · {formatTime(reply.createdAt, lang)}</div>
          <p className="slip-body">{reply.body}</p>
        </div>
      ))}
      <Link href="/#join">{tr(lang === "zh" ? "去 𝕏 继续讨论" : "Continue on 𝕏")} ↗</Link>
    </article>
  );
}
