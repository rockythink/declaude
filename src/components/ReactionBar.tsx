"use client";

import { REACTIONS } from "@/lib/constants";
import { REACTION_LABEL, t } from "@/lib/copy";
import type { PostCard } from "@/lib/types";
import { useLang } from "./LangProvider";

type Props = {
  post: PostCard;
  loggedIn: boolean;
  onChange: (post: PostCard) => void;
};

export function ReactionBar({ post, loggedIn, onChange }: Props) {
  const { lang } = useLang();
  const copy = t(lang);

  async function upvote() {
    if (!loggedIn) {
      window.location.href = "/login";
      return;
    }
    const res = await fetch(`/api/posts/${post.id}/upvote`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: "{}",
    });
    if (!res.ok) return;
    const data = (await res.json()) as { upvoted: boolean; upvoteCount: number };
    onChange({ ...post, upvoted: data.upvoted, upvoteCount: data.upvoteCount });
  }

  async function react(kind: string) {
    if (!loggedIn) {
      window.location.href = "/login";
      return;
    }
    const res = await fetch(`/api/posts/${post.id}/react`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind }),
    });
    if (!res.ok) return;
    const data = (await res.json()) as { active: boolean; count: number; kind: string };
    const myReactions = data.active
      ? [...new Set([...post.myReactions, data.kind])]
      : post.myReactions.filter((item) => item !== data.kind);
    onChange({
      ...post,
      myReactions,
      reactions: { ...post.reactions, [data.kind]: data.count },
    });
  }

  return (
    <div className="reaction-bar">
      <button type="button" className={post.upvoted ? "vote on" : "vote"} onClick={() => void upvote()}>
        {copy.upvote} · {post.upvoteCount}
      </button>
      {REACTIONS.map((item) => {
        const active = post.myReactions.includes(item.kind);
        const count = post.reactions[item.kind] ?? 0;
        return (
          <button
            key={item.kind}
            type="button"
            className={active ? "vote on" : "vote"}
            onClick={() => void react(item.kind)}
          >
            {REACTION_LABEL[lang][item.kind] ?? item.label} · {count}
          </button>
        );
      })}
    </div>
  );
}
