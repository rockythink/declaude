"use client";

import { postKey } from "@/lib/share-catalog";
import { ShareX } from "@/components/ShareX";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { wallPage } from "@/lib/wall";
import { useLang } from "./LangProvider";

export function XWall({ page, pages, posts, matched, total, query, filter }: ReturnType<typeof wallPage>) {
  const { lang, locale, copy, tr } = useLang();
  const zh = lang === "zh";
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    // A search can be typed while the server-rendered page is still hydrating.
    const selected = new URL(location.href).searchParams.get("post");
    if (selected) document.getElementById("voice-" + selected)?.scrollIntoView({ block: "center" });
    const field = input.current;
    if (field && field.value !== field.defaultValue) field.form?.requestSubmit();
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  function href(n: number, selected = filter, text = query) {
    const params = new URLSearchParams();
    if (n > 1) params.set("page", String(n));
    if (selected !== "all") params.set("filter", selected);
    if (text) params.set("q", text);
    if (locale !== "en") params.set("lang", locale);
    return "/wall" + (params.size ? "?" + params : "");
  }

  return (
    <section className="x-wall" aria-label={copy.xAria}>
      <a className="return-to-story" href="/#voices">{tr(zh ? "← 返回发声现场" : "← Back to #DeClaude")}</a>
      <div className="module-actions"><h1>{copy.xTitle}</h1><ShareX path="/wall" title={copy.xTitle} /></div>
      <p className="x-source">{copy.xSource}</p>
      <p className="x-count" role="status">
        {copy.xCount.replace("{total}", String(total))}
        {matched !== total ? " · " + copy.xFiltered.replace("{matched}", String(matched)) : ""}
        {matched > 0 && ` · ${page} / ${pages}`}
      </p>
      <div className="x-toolbar">
        <div className="x-filters" role="group" aria-label={copy.xFilterAria}>
          {([["all", copy.xFilterAll], ["zh", copy.xFilterZh], ["en", copy.xFilterEn]] as const).map(([value, label]) =>
            <a key={value} className={filter === value ? "chip on" : "chip"} aria-current={filter === value} href={href(1, value)}>{label}</a>
          )}
        </div>
        <form className="x-search" action="/wall" role="search" onSubmit={() => { if (timer.current) clearTimeout(timer.current); }}>
          {filter !== "all" && <input type="hidden" name="filter" value={filter} />}
          <input type="hidden" name="lang" value={locale} />
          <input ref={input} type="search" name="q" maxLength={100} defaultValue={query} placeholder={copy.xSearch} aria-label={copy.xSearch}
            onChange={event => {
              const text = event.target.value.trim();
              if (timer.current) clearTimeout(timer.current);
              timer.current = setTimeout(() => router.replace(href(1, filter, text), { scroll: false }), 350);
            }} />
          <button type="submit" className="chip">{tr(zh ? "搜索" : "Search")}</button>
        </form>
      </div>
      {posts.length === 0 ? <p className="x-empty">{copy.xEmpty}</p> : (
        <div className="x-grid">
          {posts.map(post => (
            <article id={`voice-${postKey(post)}`} key={post.url} className="x-card">
              <header>
                <span className="x-avatar" aria-hidden="true">
                  {Array.from(post.name)[0]}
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
              <blockquote dir="auto">{post.quote}</blockquote>
              <p className="x-take">{lang === "en" ? post.takeawayEn : post.takeaway}</p>
              <p className="x-metrics">
                <span>♥ {post.likes}</span>
                <span>↻ {post.reposts}</span>
                <span>◉ {post.views}</span>
              </p>
              <a href={post.url} target="_blank" rel="noopener noreferrer">
                {copy.openPost}
              </a>
              {" "}<ShareX path={`/wall?post=${postKey(post)}#voice-${postKey(post)}`} title={`@${post.handle} · ${copy.xTitle}`} />
            </article>
          ))}
        </div>
      )}
      <nav className="x-more" aria-label={tr(zh ? "帖子分页" : "Post pages")}>
        {page > 1 && <Link className="chip" href={href(page - 1)}>← {tr(zh ? "上一页" : "Previous")}</Link>}
        {page < pages && <Link className="chip" href={href(page + 1)}>{tr(zh ? "下一页" : "Next")} →</Link>}
      </nav>
    </section>
  );
}
