"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { LIMITS, type Tag } from "@/lib/constants";
import { STAMP_LABEL, TAG_LABEL, t } from "@/lib/copy";
import { formatTime } from "@/lib/format";
import type { PostCard, ReplyCard } from "@/lib/types";
import { useLang } from "./LangProvider";
import { ReactionBar } from "./ReactionBar";
import { ReceiptCard } from "./ReceiptCard";

type Props = {
  loggedIn: boolean;
  initialPost: PostCard;
  initialReplies: ReplyCard[];
};

export function PostThread({ loggedIn, initialPost, initialReplies }: Props) {
  const { lang } = useLang();
  const copy = t(lang);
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
    if (!window.confirm(copy.wallDelete)) return;
    const res = await fetch(`/api/posts/${post.id}`, {
      method: "DELETE",
      credentials: "same-origin",
    });
    if (res.ok) window.location.href = "/";
  }

  async function removeReply(id: string) {
    if (!window.confirm(copy.replyDelete)) return;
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
        setError(data.error ?? copy.replyFail);
        return;
      }
      setBody("");
      await reload();
    } catch {
      setError(copy.netFail);
    } finally {
      setPending(false);
    }
  }

  return (
    <article className="thread">
      <p className="back-link">
        <Link href="/#wall">{copy.backWall}</Link>
      </p>
      <div className={post.pinned ? "slip pinned" : "slip"}>
        <div className="slip-meta">
          <span className="author">{post.author}</span>
          <time dateTime={post.createdAt}>{formatTime(post.createdAt, lang)}</time>
          {post.tag ? <span className="tag">{TAG_LABEL[lang][post.tag as Tag] ?? post.tag}</span> : null}
        </div>
        <h1 className="slip-body">{post.body}</h1>
        {post.tag && STAMP_LABEL[lang][post.tag] ? <span className="post-stamp">{STAMP_LABEL[lang][post.tag]}</span> : null}
        <ReceiptCard post={post} />
        <ReactionBar post={post} loggedIn={loggedIn} onChange={setPost} />
        {post.mine ? (
          <div className="slip-actions">
            <button type="button" className="text-btn danger" onClick={() => void removePost()}>
              {copy.wallRip}
            </button>
          </div>
        ) : null}
      </div>

      <section className="replies">
        <h2>
          {copy.replies} {replies.length}
        </h2>
        {replies.length === 0 ? <p className="empty">{copy.noReplies}</p> : null}
        <ol>
          {replies.map((reply) => (
            <li key={reply.id} className="reply">
              <div className="slip-meta">
                <span className="author">{reply.author}</span>
                <time dateTime={reply.createdAt}>{formatTime(reply.createdAt, lang)}</time>
                {reply.mine ? (
                  <button
                    type="button"
                    className="text-btn danger"
                    onClick={() => void removeReply(reply.id)}
                  >
                    {copy.delete}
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
          <label htmlFor="reply-body">{copy.replyLabel}</label>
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
            {pending ? copy.replyBusy : copy.replySend}
          </button>
        </form>
      ) : (
        <p className="locked-note">
          <Link href="/login">{copy.login}</Link> {copy.replyLock}
        </p>
      )}
    </article>
  );
}
