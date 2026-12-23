"use client";

import { useState } from "react";
import { t } from "@/lib/copy";
import { FEATURED_POSTS } from "@/lib/x-posts";
import { useLang } from "./LangProvider";

export function XWall() {
  const { lang } = useLang();
  const copy = t(lang);
  const [limit, setLimit] = useState(2);
  return (
    <section className="x-wall" aria-label={copy.xAria}>
      <h2>{copy.xTitle}</h2>
      <p className="x-source">{copy.xSource}</p>
      <div className="x-grid">
        {FEATURED_POSTS.slice(0, limit).map((post) => (
          <article key={post.url} className="x-card">
            <header>
              <span className="x-avatar" aria-hidden="true">
                {post.name.slice(0, 1)}
              </span>
              <div>
                <strong>
                  {post.name}
                  {post.verified ? <i className="x-verified" title={copy.verified}>✓</i> : null}
                </strong>
                <span>
                  @{post.handle}
                  {post.org ? ` · ${post.org}` : ""} · {post.date}
                </span>
              </div>
            </header>
            <blockquote>{post.quote}</blockquote>
            <p className="x-take">{lang === "en" ? post.takeawayEn : post.takeaway}</p>
            <p className="x-metrics">
              <span>♥ {post.likes}</span>
              <span>↻ {post.reposts}</span>
              <span>◉ {post.views}</span>
            </p>
            <a href={post.url} target="_blank" rel="noopener noreferrer">
              {copy.openPost}
            </a>
          </article>
        ))}
      </div>
      {limit < FEATURED_POSTS.length && (
        <button className="chip" type="button" onClick={() => setLimit(limit + 2)}>
          {lang === "zh" ? "再看两条" : "Show more"} ↓
        </button>
      )}
    </section>
  );
}
