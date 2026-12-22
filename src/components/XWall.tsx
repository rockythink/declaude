import { FEATURED_POSTS } from "@/lib/x-posts";

export function XWall() {
  return (
    <section className="x-wall" aria-label="X 现场">
      <h2>X 现场 · 大 V 与高赞实锤</h2>
      <div className="x-grid">
        {FEATURED_POSTS.map((post) => (
          <article key={post.url} className="x-card">
            <header>
              <span className="x-avatar" aria-hidden="true">
                {post.name.slice(0, 1)}
              </span>
              <div>
                <strong>
                  {post.name}
                  {post.verified ? <i className="x-verified" title="认证">✓</i> : null}
                </strong>
                <span>
                  @{post.handle}
                  {post.org ? ` · ${post.org}` : ""} · {post.date}
                </span>
              </div>
            </header>
            <blockquote>{post.quote}</blockquote>
            <p className="x-take">{post.takeaway}</p>
            <p className="x-metrics">
              <span>♥ {post.likes}</span>
              <span>↻ {post.reposts}</span>
              <span>◉ {post.views}</span>
            </p>
            <a href={post.url} target="_blank" rel="noopener noreferrer">
              打开原帖
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
