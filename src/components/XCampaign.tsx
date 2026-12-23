"use client";

import { useEffect, useState, type FormEvent } from "react";
import { issuePath } from "@/lib/social-preview";
import { issues } from "@/lib/boycott";
import { xIntent } from "@/lib/x-share";
import { useLang } from "./LangProvider";
import { XEmbed } from "./XEmbed";
import { ProtestPoster } from "./ProtestPoster";

const messages = {
  invalid_url: ["请粘贴完整的公开 X 帖子链接。", "Paste a full public X post URL."],
  missing_tag: ["原帖正文没有 #DeClaude。请带上标签重新发帖。", "The original post needs the #DeClaude hashtag."],
  unavailable: ["帖子不可访问，请检查是否已删除或设为私密。", "Post unavailable. Check if it’s private or deleted."],
  retry: ["暂时无法核验，请稍后再试。", "Could not verify the post. Try again later."],
  limited: ["提交过于频繁，请稍后重试。", "Submission limit reached. Try again later."],
  skipped: ["此链接未收录。", "This link was not indexed."],
  indexed: ["已核验并收录。重复提交不会增加计数。", "Verified and indexed. Repeat submissions count once."],
};

type Entry = { id: string; handle: string; topic: string; lang: string; date: string; total: number };
const topics = [
  ["", "全部", "All"], ["refund", "退款", "Refunds"], ["ban", "封号", "Bans"],
  ["privacy", "隐私", "Privacy"], ["other", "其他", "Other"],
];

export function XCampaign() {
  const { lang } = useLang();
  const zh = lang === "zh";
  const [index, setIndex] = useState(0);
  const [tone, setTone] = useState(1);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<keyof typeof messages>();
  const [busy, setBusy] = useState(false);
  const [topic, setTopic] = useState("");
  const [offset, setOffset] = useState(0);
  const [revision, setRevision] = useState(0);
  const [posts, setPosts] = useState<Entry[]>();
  const [error, setError] = useState(false);
  const issue = issues[index];
  const item = issue[lang];
  const link = `https://declaude.wtf${issuePath(issue.id, lang)}`;
  const text = [
    zh ? `谢谢 Anthropic 又给我上了一课。总算知道该问什么了。\n${item.title}` : `Thanks for the lesson, Anthropic. One quick question.\n${item.title}`,
    zh ? `Anthropic，${item.title} 给个痛快话！` : `Anthropic, ${item.title} Give us a straight answer.`,
    zh ? `${item.brief}\n我支持暂停续费。公开记录在这里。` : `${item.brief}\nI’m calling for a pause on renewals. Here’s the record.`,
  ][tone];

  useEffect(() => {
    function choose() {
      const n = issues.findIndex(i => location.hash === "#join-" + i.id);
      if (n >= 0) {
        setIndex(n);
        document.getElementById("join")?.scrollIntoView();
      }
    }
    choose();
    window.addEventListener("hashchange", choose);
    return () => window.removeEventListener("hashchange", choose);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    async function load() {
      try {
        const response = await fetch(`/api/x/posts?topic=${topic}&limit=6&offset=${offset}`, { signal: controller.signal });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (!controller.signal.aborted) {
          setPosts(data.posts);
          setError(false);
        }
      } catch { if (!controller.signal.aborted) setError(true); }
    }
    void load();
    const timer = setInterval(() => { if (!document.hidden) void load(); }, 120000);
    return () => { clearInterval(timer); controller.abort(); };
  }, [offset, topic, revision]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus(undefined);
    try {
      const response = await fetch("/api/x/import", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urls: [input.trim()] }),
      });
      const outcome = response.ok ? (await response.json()).results[0].status : response.status === 429 ? "limited" : "retry";
      setStatus(outcome);
      if (outcome === "indexed") {
        setTopic("");
        setOffset(0);
        setRevision(n => n + 1);
        setInput("");
      }
    } catch { setStatus("retry"); }
    finally { setBusy(false); }
  }

  return (
    <section className="campaign-x" id="join" tabIndex={-1}>
      <div className="campaign-split">
        <div>
          <h2>{zh ? "有话，直接说。" : "Say it on 𝕏."}<br /><em>#DeClaude</em></h2>
          <p>{zh ? "这里不用注册。选个问题，带标签在 𝕏 公开发帖。发布前可以改成自己的话。" : "No signup here. Pick a question and post publicly on X. Make the words yours before sending."}</p>
          <ProtestPoster reason={item.title} />
        </div>
        <div className="x-draft">
          <select aria-label={zh ? "选择问题" : "Choose a question"} value={index} onChange={e => { setIndex(Number(e.target.value)); history.replaceState(null, "", "#join"); }}>
            {issues.map((i, n) => <option key={i.id} value={n}>{n + 1}. {i[lang].title}</option>)}
          </select>
          <div className="x-options">
            {(zh ? ["阴阳怪气", "怒火中烧", "有理有据"] : ["Dry wit", "Furious", "Just facts"]).map((label, n) =>
              <button key={n} type="button" aria-pressed={tone === n} onClick={() => setTone(n)}>{label}</button>)}
          </div>
          <p aria-live="polite">{text} <b>#DeClaude</b></p>
          <a className="x-post-btn" href={xIntent(text, link)} target="_blank" rel="noopener noreferrer">{zh ? "去 𝕏 发帖" : "Compose on 𝕏"} ↗</a>
        </div>
      </div>
      <div id="voices" tabIndex={-1} className="x-index">
        <h2>{zh ? "全球发声现场" : "Voices around the world"}</h2>
        <p>{zh ? "发过了？贴上公开链接，核验标签后立即收录。只核对原帖和标签，不核实个人主张。请隐去订单号和联系方式。" : "Already posted? Paste the public link. We check the post and tag, not the claims. Keep order IDs and contact details private."}</p>
        <form onSubmit={submit}>
          <input aria-label={zh ? "帖子链接" : "X post URL"} required maxLength={1024} type="url" placeholder="https://x.com/…/status/…" value={input} onChange={e => { setInput(e.target.value); setStatus(undefined); }} disabled={busy} />
          <button className="x-post-btn" disabled={busy}>{busy ? "…" : zh ? "检查收录" : "Check post"}</button>
        </form>
        <div role="status">{status && messages[status][zh ? 0 : 1]}</div>
        <div className="x-options">
          {topics.map(([key, cn, en]) => <button key={key} aria-pressed={topic === key} onClick={() => { setTopic(key); setPosts(undefined); setOffset(0); }}>{zh ? cn : en}</button>)}
        </div>
        {error ? <button onClick={() => setRevision(n => n + 1)}>{zh ? "加载失败，重试" : "Unable to load. Retry"}</button> :
          posts && (posts.length ? <>
            <p>{zh ? `${posts[0].total} 条已核验链接 · 按原帖时间排列` : `${posts[0].total} tagged links · newest first`}</p>
            <div className="indexed-grid">
              {posts.map(post => {
                const url = `https://x.com/${post.handle}/status/${post.id}`;
                return <article key={post.id}>
                  <a target="_blank" rel="noopener noreferrer" href={url}>@{post.handle} ↗</a>
                  <small>{post.date.slice(0,10)} · {topics.find(t => t[0] === post.topic)?.[zh ? 1 : 2]} · {post.lang}</small>
                  <XEmbed id={post.id} />
                  <a href={xIntent("", url)} target="_blank" rel="noopener noreferrer">{zh ? "带标签分享" : "Share with tag"} ↗</a>
                </article>;
              })}
            </div>
            {offset + posts.length < posts[0].total && <button className="chip" onClick={() => setOffset(n => n + 6)}>{zh ? "下一页" : "Next"} →</button>}
          </> : <p>{zh ? "这里还没有符合条件的链接。下方可以查看编辑精选。" : "No matching links yet. Browse the editorial picks below."}</p>)}
        {offset > 0 && <button className="chip" onClick={() => setOffset(n => n - 6)}>← {zh ? "上一页" : "Previous"}</button>}
        <div className="feature-links">
          <a target="_blank" rel="noopener noreferrer" href="https://x.com/search?q=%23DeClaude&f=live">{zh ? "在 𝕏 看最新讨论" : "Latest on 𝕏"} ↗</a>
          <a href="/wall">{zh ? "查看全部编辑精选" : "Browse editorial picks"} ↗</a>
        </div>
      </div>
    </section>
  );
}
