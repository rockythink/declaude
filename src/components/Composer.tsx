"use client";

import { FormEvent, useState } from "react";
import { LIMITS, PRIMARY_TAG, TAGS } from "@/lib/constants";
import { TAG_LABEL, t } from "@/lib/copy";
import { useLang } from "./LangProvider";

type Props = {
  loggedIn: boolean;
  onPosted: () => void;
};

export function Composer({ loggedIn, onPosted }: Props) {
  const { lang } = useLang();
  const copy = t(lang);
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
        setError(data.error ?? copy.wallFailPost);
        return;
      }
      setBody("");
      setTag(PRIMARY_TAG);
      setLostUsd("");
      setUnusedDays("");
      onPosted();
    } catch {
      setError(copy.netFail);
    } finally {
      setPending(false);
    }
  }

  if (!loggedIn) {
    return (
      <section className="composer locked">
        <p>{copy.wallLock}</p>
        <div className="composer-actions">
          <a href="/login" className="btn">
            {copy.login}
          </a>
          <a href="/register" className="btn ghost">
            {copy.register}
          </a>
        </div>
      </section>
    );
  }

  return (
    <form className="composer" onSubmit={onSubmit}>
      <label htmlFor="vent-body">{copy.wallWrite}</label>
      <textarea
        id="vent-body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        maxLength={LIMITS.postMax}
        rows={5}
        placeholder={copy.composerPh}
        required
      />
      <div className="money-row">
        <label>
          {copy.wallLost}
          <input
            inputMode="decimal"
            value={lostUsd}
            onChange={(e) => setLostUsd(e.target.value)}
            placeholder="$250"
          />
        </label>
        <label>
          {copy.wallDays}
          <input
            inputMode="numeric"
            value={unusedDays}
            onChange={(e) => setUnusedDays(e.target.value)}
            placeholder="18"
          />
        </label>
      </div>
      <div className="tag-row" role="group" aria-label={copy.tags}>
        {TAGS.map((item) => (
          <button
            key={item}
            type="button"
            className={tag === item ? "chip on" : "chip"}
            onClick={() => setTag(tag === item ? "" : item)}
          >
            {TAG_LABEL[lang][item]}
          </button>
        ))}
      </div>
      <div className="composer-foot">
        <span>
          {body.trim().length}/{LIMITS.postMax}
        </span>
        <button type="submit" className="btn" disabled={pending}>
          {pending ? copy.wallPosting : copy.wallPost}
        </button>
      </div>
      {error ? <p className="form-error">{error}</p> : null}
    </form>
  );
}
