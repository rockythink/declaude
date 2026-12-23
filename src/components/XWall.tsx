"use client";

import { useMemo, useState } from "react";
import { xIntent } from "@/lib/x-share";
import { t } from "@/lib/copy";
import { FEATURED_POSTS, type FeaturedPost } from "@/lib/x-posts";
import { useLang } from "./LangProvider";

const PAGE_SIZE = 12;

type QuoteLang = "all" | "zh" | "en";

function quoteLang(post: FeaturedPost): Exclude<QuoteLang, "all"> {
  return /[\u3400-\u9fff]/.test(post.quote) ? "zh" : "en";
}

function matchesQuery(post: FeaturedPost, query: string) {
  if (!query) return true;
  const haystack = [post.name, post.handle, post.quote, post.takeaway, post.takeawayEn]
    .join("\n")
    .toLowerCase();
  return haystack.includes(query);
}

export function XWall() {
  const { lang } = useLang();
  const copy = t(lang);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [quoteFilter, setQuoteFilter] = useState<QuoteLang>("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      FEATURED_POSTS.filter((post) => {
        if (quoteFilter !== "all" && quoteLang(post) !== quoteFilter) return false;
        return matchesQuery(post, normalizedQuery);
      }),
    [quoteFilter, normalizedQuery],
  );

  const visibleCount = Math.min(limit, filtered.length);
  const remaining = Math.max(0, filtered.length - visibleCount);

  function resetLimit() {
    setLimit(PAGE_SIZE);
  }

  return (
    <section className="x-wall" aria-label={copy.xAria}>
      <h2>{copy.xTitle}</h2>
      <p className="x-source">{copy.xSource}</p>
      <p className="x-count">
        {copy.xCount.replace("{total}", String(FEATURED_POSTS.length))}
        {filtered.length !== FEATURED_POSTS.length
          ? ` · ${copy.xFiltered.replace("{matched}", String(filtered.length))}`
          : ""}
        {` · ${copy.xShowing
          .replace("{shown}", String(visibleCount))
          .replace("{matched}", String(filtered.length))}`}
      </p>
      <div className="x-toolbar">
        <div className="x-filters" role="group" aria-label={copy.xFilterAria}>
          {(
            [
              ["all", copy.xFilterAll],
              ["zh", copy.xFilterZh],
              ["en", copy.xFilterEn],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={quoteFilter === value ? "chip on" : "chip"}
              aria-pressed={quoteFilter === value}
              onClick={() => {
                setQuoteFilter(value);
                resetLimit();
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="x-search">
          <input
            type="search"
            value={query}
            placeholder={copy.xSearch}
            aria-label={copy.xSearch}
            onChange={(event) => {
              setQuery(event.target.value);
              resetLimit();
            }}
          />
        </label>
      </div>
      {filtered.length === 0 ? (
        <p className="x-empty">{copy.xEmpty}</p>
      ) : (
        <div className="x-grid">
          {filtered.map((post, index) => (
            <article key={post.url} className="x-card" hidden={index >= limit}>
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
              {" "}<a href={xIntent("", post.url)} target="_blank" rel="noopener noreferrer">{lang === "zh" ? "带 #DeClaude 分享" : "Share with #DeClaude"} ↗</a>
            </article>
          ))}
        </div>
      )}
      {remaining > 0 && (
        <div className="x-more">
          <button
            className="chip"
            type="button"
            onClick={() => setLimit((current) => Math.min(filtered.length, current + PAGE_SIZE))}
          >
            {copy.xLoadMore} ↓
          </button>
          <button className="chip" type="button" onClick={() => setLimit(filtered.length)}>
            {copy.xShowAll}
          </button>
        </div>
      )}
    </section>
  );
}
