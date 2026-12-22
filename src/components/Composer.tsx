"use client";

import { FormEvent, useState } from "react";
import { LIMITS, PRIMARY_TAG, TAGS } from "@/lib/constants";

type Props = {
  loggedIn: boolean;
  onPosted: () => void;
};

export function Composer({ loggedIn, onPosted }: Props) {
  const [body, setBody] = useState("");
  const [tag, setTag] = useState(PRIMARY_TAG);
  const [lostUsd, setLostUsd] = useState("");
  const [unusedDays, setUnusedDays] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!loggedIn) return;
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          body,
          tag: tag || null,
          lostUsd: lostUsd || null,
          unusedDays: unusedDays || null,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "发布失败");
        return;
      }
      setBody("");
      setTag(PRIMARY_TAG);
      setLostUsd("");
      setUnusedDays("");
      onPosted();
    } catch {
      setError("网络异常，请重试");
    } finally {
      setPending(false);
    }
  }

  if (!loggedIn) {
    return (
      <section className="composer locked">
        <p>注册后开喷</p>
        <div className="composer-actions">
          <a href="/login" className="btn">
            回来继续喷
          </a>
          <a href="/register" className="btn ghost">
            免安全审查注册
          </a>
        </div>
      </section>
    );
  }

  return (
    <form className="composer" onSubmit={onSubmit}>
      <label htmlFor="vent-body">写下吐槽</label>
      <textarea
        id="vent-body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        maxLength={LIMITS.postMax}
        rows={5}
        placeholder="封号不退钱。勿写隐私，勿威胁。"
        required
      />
      <div className="money-row">
        <label>
          未退 $
          <input
            inputMode="decimal"
            value={lostUsd}
            onChange={(e) => setLostUsd(e.target.value)}
            placeholder="$250"
          />
        </label>
        <label>
          未用天数
          <input
            inputMode="numeric"
            value={unusedDays}
            onChange={(e) => setUnusedDays(e.target.value)}
            placeholder="18"
          />
        </label>
      </div>
      <div className="tag-row" role="group" aria-label="可选标签">
        {TAGS.map((item) => (
          <button
            key={item}
            type="button"
            className={tag === item ? "chip on" : "chip"}
            onClick={() => setTag(tag === item ? "" : item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="composer-foot">
        <span>
          {body.trim().length}/{LIMITS.postMax}
        </span>
        <button type="submit" className="btn" disabled={pending}>
          {pending ? "贴墙中…" : "贴上墙"}
        </button>
      </div>
      {error ? <p className="form-error">{error}</p> : null}
    </form>
  );
}
