"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { STAMPS, TAGS } from "@/lib/constants";
import { formatTime } from "@/lib/format";
import { FAKE_SUPPORT_REPLY } from "@/lib/parody";
import type { FeedSort, PostCard } from "@/lib/types";
import { notifyWallRefresh } from "@/lib/wall-events";
import { Composer } from "./Composer";
import { ParodyDesk } from "./ParodyDesk";
import { ReactionBar } from "./ReactionBar";
import { ReceiptCard } from "./ReceiptCard";

type Props = {
  loggedIn: boolean;
  initialPosts: PostCard[];
};

export function Feed({ loggedIn, initialPosts }: Props) {
  const [posts, setPosts] = useState(initialPosts);
  const [tag, setTag] = useState("");
  const [sort, setSort] = useState<FeedSort>("newest");
  const [stampMode, setStampMode] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const params = new URLSearchParams();
    if (tag) params.set("tag", tag);
    params.set("sort", sort);
    const res = await fetch(`/api/posts?${params.toString()}`, {
      cache: "no-store",
      credentials: "same-origin",
    });
    if (!res.ok) {
      setError("墙面加载失败，请刷新。安全委员会表示这不怪他们。");
      return;
    }
    const data = (await res.json()) as { posts: PostCard[] };
    setPosts(data.posts);
    setError("");
    notifyWallRefresh();
  }, [tag, sort]);

  useEffect(() => {
    void load();
  }, [load]);

  async function remove(id: string) {
    if (!window.confirm("确定撕掉这张帖？")) return;
    const res = await fetch(`/api/posts/${id}`, {
      method: "DELETE",
      credentials: "same-origin",
    });
    if (res.ok) void load();
  }

  return (
    <div className="feed-wrap">
      <ParodyDesk stampMode={stampMode} onToggleStamp={() => setStampMode((value) => !value)} />
      <Composer loggedIn={loggedIn} onPosted={() => void load()} />

      <div className="filters">
        <div className="tag-row">
          <button type="button" className={tag === "" ? "chip on" : "chip"} onClick={() => setTag("")}>
            全部事故
          </button>
          {TAGS.map((item) => (
            <button
              key={item}
              type="button"
              className={tag === item ? "chip on" : "chip"}
              onClick={() => setTag(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="sort-row">
          <button
            type="button"
            className={sort === "newest" ? "chip on" : "chip"}
            onClick={() => setSort("newest")}
          >
            最新挨打
          </button>
          <button
            type="button"
            className={sort === "top" ? "chip on" : "chip"}
            onClick={() => setSort("top")}
          >
            同感最多
          </button>
        </div>
      </div>

      {error ? <p className="form-error">{error}</p> : null}

      <ol className="wall">
        {posts.length === 0 ? (
          <li className="empty">墙上还空着。</li>
        ) : (
          posts.map((post) => (
            <li key={post.id} className={post.pinned ? "slip pinned" : "slip"}>
              <div className="slip-meta">
                <span className="author">{post.author}</span>
                <time dateTime={post.createdAt}>{formatTime(post.createdAt)}</time>
                {post.tag ? <span className="tag">{post.tag}</span> : null}
                {post.pinned ? <span className="pin">墙公告</span> : null}
              </div>
              <p className="slip-body">{post.body}</p>
              {post.tag && STAMPS[post.tag] ? (
                <span className="post-stamp">{STAMPS[post.tag]}</span>
              ) : post.pinned ? (
                <span className="post-stamp">经安全委员会慎重决定</span>
              ) : null}
              <ReceiptCard post={post} />
              {stampMode ? <p className="fake-support">{FAKE_SUPPORT_REPLY}</p> : null}
              <ReactionBar
                post={post}
                loggedIn={loggedIn}
                onChange={(next) =>
                  setPosts((current) => current.map((item) => (item.id === next.id ? next : item)))
                }
              />
              <div className="slip-actions">
                <Link href={`/p/${post.id}`}>接话 · {post.replyCount}</Link>
                {post.mine ? (
                  <button type="button" className="text-btn danger" onClick={() => void remove(post.id)}>
                    撕掉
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
