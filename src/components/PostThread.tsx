"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { LIMITS, STAMPS } from "@/lib/constants";
import { formatTime } from "@/lib/format";
import type { PostCard, ReplyCard } from "@/lib/types";
import { ReactionBar } from "./ReactionBar";
import { ReceiptCard } from "./ReceiptCard";

type Props = {
  loggedIn: boolean;
  initialPost: PostCard;
  initialReplies: ReplyCard[];
};

export function PostThread({ loggedIn, initialPost, initialReplies }: Props) {
  const [post, setPost] = useState(initialPost);
  const [replies, setReplies] = useState(initialReplies);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function reload() {
    const res = await fetch(`/api/posts/${post.id}`, {
      cache: "no-store",
      credentials: "same-origin",
    });
    if (!res.ok) return;
    const data = (await res.json()) as { post: PostCard; replies: ReplyCard[] };
    setPost(data.post);
    setReplies(data.replies);
  }

  async function removePost() {
    if (!window.confirm("确定撕掉这张帖？")) return;
    const res = await fetch(`/api/posts/${post.id}`, {
      method: "DELETE",
      credentials: "same-origin",
    });
    if (res.ok) window.location.href = "/";
  }

  async function removeReply(id: string) {
    if (!window.confirm("确定删除这条接话？")) return;
    const res = await fetch(`/api/replies/${id}`, {
      method: "DELETE",
      credentials: "same-origin",
    });
    if (res.ok) void reload();
  }

  async function onReply(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await fetch(`/api/posts/${post.id}/replies`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ body }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "回复失败");
        return;
      }
      setBody("");
      await reload();
    } catch {
      setError("网络异常，请重试");
    } finally {
      setPending(false);
    }
  }

  return (
    <article className="thread">
      <p className="back-link">
        <Link href="/">← 返回墙面</Link>
      </p>
      <div className={post.pinned ? "slip pinned" : "slip"}>
        <div className="slip-meta">
          <span className="author">{post.author}</span>
          <time dateTime={post.createdAt}>{formatTime(post.createdAt)}</time>
          {post.tag ? <span className="tag">{post.tag}</span> : null}
        </div>
        <p className="slip-body">{post.body}</p>
        {post.tag && STAMPS[post.tag] ? <span className="post-stamp">{STAMPS[post.tag]}</span> : null}
        <ReceiptCard post={post} />
        <ReactionBar post={post} loggedIn={loggedIn} onChange={setPost} />
        {post.mine ? (
          <div className="slip-actions">
            <button type="button" className="text-btn danger" onClick={() => void removePost()}>
              撕掉
            </button>
          </div>
        ) : null}
      </div>

      <section className="replies">
        <h2>接话 {replies.length}</h2>
        {replies.length === 0 ? <p className="empty">还没有人接话。对话尚未被安全结束。</p> : null}
        <ol>
          {replies.map((reply) => (
            <li key={reply.id} className="reply">
              <div className="slip-meta">
                <span className="author">{reply.author}</span>
                <time dateTime={reply.createdAt}>{formatTime(reply.createdAt)}</time>
                {reply.mine ? (
                  <button
                    type="button"
                    className="text-btn danger"
                    onClick={() => void removeReply(reply.id)}
                  >
                    删除
                  </button>
                ) : null}
              </div>
              <p>{reply.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {loggedIn ? (
        <form className="composer" onSubmit={onReply}>
          <label htmlFor="reply-body">接着喷，或者提交给地球球长</label>
          <textarea
            id="reply-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            maxLength={LIMITS.replyMax}
            rows={4}
            required
          />
          {error ? <p className="form-error">{error}</p> : null}
          <button type="submit" className="btn" disabled={pending}>
            {pending ? "提交中…" : "提交给地球球长"}
          </button>
        </form>
      ) : (
        <p className="locked-note">
          <Link href="/login">回来继续喷</Link> 后可以接话。
        </p>
      )}
    </article>
  );
}
