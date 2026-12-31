"use client";

import { ShareX } from "@/components/ShareX";
import { useEffect, useState, type FormEvent } from "react";
import { issuePath } from "@/lib/social-preview";
import { issues } from "@/lib/boycott";
import { xIntent } from "@/lib/x-share";
import { useLang } from "./LangProvider";
import { XEmbed } from "./XEmbed";
import { ProtestPoster } from "./ProtestPoster";
import { XStatsTeaser } from "./XStatsTeaser";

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
  const { lang, locale, tr } = useLang();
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
  const item = { title: tr(issue[lang].title), brief: tr(issue[lang].brief) };
  const link = `https://declaude.wtf${issuePath(issue.id, locale)}`;
  const text = [
    zh ? `${tr("谢谢 Anthropic 又给我上了一课。总算知道该问什么了。")}\n${item.title}` : `${tr("Thanks for the lesson, Anthropic. One quick question.")}\n${item.title}`,
    zh ? `Anthropic，${item.title} ${tr("给个痛快话！")}` : `Anthropic, ${item.title} ${tr("Give us a straight answer.")}`,
    zh ? `${item.brief}\n${tr("我支持暂停续费。公开记录在这里。")}` : `${item.brief}\n${tr("I’m calling for a pause on renewals. Here’s the record.")}`,
  ][tone];

  function selectIssue(n: number) {
    setIndex(n);
    history.replaceState(history.state, "", "#join-" + issues[n].id);
  }

  function showPosts(key: string, nextOffset: number) {
    if (topic === key && offset === nextOffset) return;
    setTopic(key);
    setOffset(nextOffset);
    setPosts(undefined);
    setError(false);
  }

  useEffect(() => {
    function choose() {
      const n = issues.findIndex(i => location.hash === "#join-" + i.id);
      if (n >= 0) {
        setIndex(n);
        document.getElementById("join")?.focus({ preventScroll: true });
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
        const response = await fetch(`/api/x/posts?topic=${topic}&limit=6&offset=${offset}`, {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]),
        });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (!controller.signal.aborted) {
          if (!data.posts.length && offset > 0) {
            setOffset(0);
            return;
          }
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
        signal: AbortSignal.timeout(15000),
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
      {issues.map(i => <span aria-hidden="true" className="join-anchor" key={i.id} id={`join-${i.id}`} />)}
      <div className="campaign-split">
        <div>
          <h2>{tr(zh ? "有话，直接说。" : "Say it on 𝕏.")}<br /><em>#DeClaude</em></h2>
          <p>{tr(zh ? "这里不用注册。选个问题，带标签在 𝕏 公开发帖。发布前可以改成自己的话。" : "No signup here. Pick a question and post publicly on X. Make the words yours before sending.")}</p>
          <div className="module-actions"><ProtestPoster reason={item.title} /><ShareX card="join" /></div>
        </div>
        <div className="x-draft">
          <select aria-label={tr(zh ? "选择问题" : "Choose a question")} value={index} onChange={e => selectIssue(Number(e.target.value))}>
            {issues.map((i, n) => <option key={i.id} value={n}>{n + 1}. {tr(i[lang].title)}</option>)}
          </select>
          <div className="x-options">
            {(zh ? ["阴阳怪气", "怒火中烧", "有理有据"] : ["Dry wit", "Furious", "Just facts"]).map((label, n) =>
              <button key={n} type="button" aria-pressed={tone === n} onClick={() => setTone(n)}>{tr(label)}</button>)}
          </div>
          <p aria-live="polite">{text} <b>#DeClaude</b></p>
          <a className="x-post-btn" href={xIntent(text, link)} target="_blank" rel="noopener noreferrer">{tr(zh ? "去 𝕏 发帖" : "Compose on 𝕏")} ↗</a>
        </div>
      </div>
      <div id="voices" tabIndex={-1} className="x-index">
        <div className="module-actions"><h2>{tr(zh ? "全球发声现场" : "Voices around the world")}</h2><ShareX card="voices" /></div>
        <XStatsTeaser />
        <p>{tr(zh ? "发过了？贴上公开链接，核验标签后立即收录。只核对原帖和标签，不核实个人主张。请隐去订单号和联系方式。" : "Already posted? Paste the public link. We check the post and tag, not the claims. Keep order IDs and contact details private.")}</p>
        <form onSubmit={submit}>
          <input aria-label={tr(zh ? "帖子链接" : "X post URL")} required maxLength={1024} type="url" placeholder="https://x.com/…/status/…" value={input} onChange={e => { setInput(e.target.value); setStatus(undefined); }} disabled={busy} />
          <button className="x-post-btn" disabled={busy}>{busy ? "…" : tr(zh ? "检查收录" : "Check post")}</button>
        </form>
        <div role="status">{status && tr(messages[status][zh ? 0 : 1])}</div>
        <div className="x-options">
          {topics.map(([key, cn, en]) => <button key={key} aria-pressed={topic === key} onClick={() => showPosts(key, 0)}>{tr(zh ? cn : en)}</button>)}
        </div>
        {error ? <button onClick={() => setRevision(n => n + 1)}>{tr(zh ? "加载失败，重试" : "Unable to load. Retry")}</button> :
          !posts ? <p role="status">{tr(zh ? "正在加载帖子…" : "Loading posts…")}</p> : (posts.length ? <>
            <p>{zh ? `${posts[0].total} 条已核验链接 · 按原帖时间排列` : `${posts[0].total} ${tr("Tagged links · newest first")}`}</p>
            <div className="indexed-grid">
              {posts.map(post => {
                const url = `https://x.com/${post.handle}/status/${post.id}`;
                return <article key={post.id}>
                  <a target="_blank" rel="noopener noreferrer" href={url}>@{post.handle} ↗</a>
                  <small>{post.date.slice(0,10)} · {tr(topics.find(t => t[0] === post.topic)?.[zh ? 1 : 2] ?? "")} · {post.lang}</small>
                  <XEmbed id={post.id} />
                  <a href={xIntent("", url)} target="_blank" rel="noopener noreferrer">{tr(zh ? "带标签分享" : "Share with tag")} ↗</a>
                </article>;
              })}
            </div>
            {offset + posts.length < posts[0].total && <button className="chip" onClick={() => showPosts(topic, offset + 6)}>{tr(zh ? "下一页" : "Next")} →</button>}
          </> : <p>{tr(zh ? "这里还没有符合条件的链接。下方可以查看编辑精选。" : "No matching links yet. Browse the editorial picks below.")}</p>)}
        {posts && offset > 0 && <button className="chip" onClick={() => showPosts(topic, offset - 6)}>← {tr(zh ? "上一页" : "Previous")}</button>}
        <div className="feature-links">
          <a target="_blank" rel="noopener noreferrer" href="https://x.com/search?q=%23DeClaude&f=live">{tr(zh ? "在 𝕏 看最新讨论" : "Latest on 𝕏")} ↗</a>
          <a href="/wall">{tr(zh ? "查看全部编辑精选" : "Browse editorial picks")} ↗</a>
        </div>
      </div>
    </section>
  );
}
