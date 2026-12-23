"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { TAGS, type Tag } from "@/lib/constants";
import { STAMP_LABEL, TAG_LABEL, t } from "@/lib/copy";
import { formatTime } from "@/lib/format";
import { FAKE_SUPPORT_REPLY, FAKE_SUPPORT_REPLY_EN } from "@/lib/parody";
import type { FeedSort, PostCard } from "@/lib/types";
import { notifyWallRefresh } from "@/lib/wall-events";
import { Composer } from "./Composer";
import { useLang } from "./LangProvider";
import { ParodyDesk } from "./ParodyDesk";
import { ReactionBar } from "./ReactionBar";
import { ReceiptCard } from "./ReceiptCard";

type Props = {
  loggedIn: boolean;
  initialPosts: PostCard[];
};

export function Feed({ loggedIn, initialPosts }: Props) {
  const { lang } = useLang();
  const copy = t(lang);
  const [posts, setPosts] = useState(initialPosts);
  const [tag, setTag] = useState("");
  const [sort, setSort] = useState<FeedSort>("newest");
  const [stampMode, setStampMode] = useState(false);
  const [error, setError] = useState("");

  const currentRequest = useRef<AbortController | null>(null);
  const load = useCallback(async () => {
    currentRequest.current?.abort();
    const request = new AbortController();
    currentRequest.current = request;
    const params = new URLSearchParams({ sort });
    if (tag) params.set("tag", tag);
    try {
      const res = await fetch(`/api/posts?${params}`, {
        cache: "no-store",
        signal: request.signal,
      });
      if (!res.ok) throw new Error(copy.wallFail);
      const data = (await res.json()) as { posts: PostCard[] };
      if (request.signal.aborted) return;
      setPosts(data.posts);
      setError("");
      notifyWallRefresh();
    } catch {
      if (!request.signal.aborted) setError(copy.wallFail);
    }
  }, [tag, sort, copy.wallFail]);

  useEffect(() => {
    void load();
    return () => currentRequest.current?.abort();
  }, [load]);

  async function remove(id: string) {
    if (!window.confirm(copy.wallDelete)) return;
    const res = await fetch(`/api/posts/${id}`, {
      method: "DELETE",
      credentials: "same-origin",
    });
    if (res.ok) void load();
  }

  return (
    <div className="feed-wrap">
      <Composer loggedIn={loggedIn} onPosted={() => void load()} />

      <details className="wall-extras">
        <summary>{lang === "zh" ? "玩玩客服官话生成器" : "Try the support reply generator"}</summary>
        <ParodyDesk stampMode={stampMode} onToggleStamp={() => setStampMode((value) => !value)} />
      </details>

      <div className="filters">
        <select value={tag} aria-label={lang === "zh" ? "筛选话题" : "Filter topics"} onChange={(event) => setTag(event.target.value)}>
          <option value="">{copy.wallAll}</option>
          {TAGS.map((item) => <option key={item} value={item}>{TAG_LABEL[lang][item]}</option>)}
        </select>
        <div className="sort-row">
          <button
            type="button"
            aria-pressed={sort === "newest"} className={sort === "newest" ? "chip on" : "chip"}
            onClick={() => setSort("newest")}
          >
            {copy.wallNew}
          </button>
          <button
            type="button"
            aria-pressed={sort === "top"} className={sort === "top" ? "chip on" : "chip"}
            onClick={() => setSort("top")}
          >
            {copy.wallTop}
          </button>
        </div>
      </div>

      {error ? <p className="form-error">{error}</p> : null}

      <ol className="wall">
        {posts.length === 0 ? (
          <li className="empty">{copy.wallEmpty}</li>
        ) : (
          posts.map((post) => (
            <li key={post.id} className={post.pinned ? "slip pinned" : "slip"}>
              <div className="slip-meta">
                <span className="author">{post.author}</span>
                <time dateTime={post.createdAt}>{formatTime(post.createdAt, lang)}</time>
                {post.tag ? <span className="tag">{TAG_LABEL[lang][post.tag as Tag] ?? post.tag}</span> : null}
                {post.pinned ? <span className="pin">{copy.wallPin}</span> : null}
              </div>
              <p className="slip-body">{post.body}</p>
              {post.tag && STAMP_LABEL[lang][post.tag] ? (
                <span className="post-stamp">{STAMP_LABEL[lang][post.tag]}</span>
              ) : post.pinned ? (
                <span className="post-stamp">{copy.pinnedStamp}</span>
              ) : null}
              <ReceiptCard post={post} />
              {stampMode ? <p className="fake-support">{lang === "en" ? FAKE_SUPPORT_REPLY_EN : FAKE_SUPPORT_REPLY}</p> : null}
              <ReactionBar
                post={post}
                loggedIn={loggedIn}
                onChange={(next) =>
                  setPosts((current) => current.map((item) => (item.id === next.id ? next : item)))
                }
              />
              <div className="slip-actions">
                <Link href={`/p/${post.id}`}>
                  {copy.wallReply} · {post.replyCount}
                </Link>
                {post.mine ? (
                  <button type="button" className="text-btn danger" onClick={() => void remove(post.id)}>
                    {copy.wallRip}
                  </button>
                ) : null}
              </div>
            </li>
          ))
        )}
      </ol>
    </div>
  );
}
