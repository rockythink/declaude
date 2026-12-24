"use client";

import { ShareX } from "@/components/ShareX";
import { useEffect, useRef, useState } from "react";
import { POLL_LABELS, isPollChoice, type PollBoard, type PollChoice } from "@/lib/poll-shared";
import { useLang } from "./LangProvider";

const storageKey = "dc_poll_individual";

// Display only. The API, persisted votes and savings estimate exclude these.
const sampleVotes: Record<PollChoice, number> = {
  chatgpt: 218, codex: 174, gemini: 146, grok: 97, cursor: 86, deepseek: 78,
  qwen: 43, kimi: 35, glm: 23, minimax: 19, mistral: 24, llama: 31, other: 26,
};
const sampleTotal = Object.values(sampleVotes).reduce((sum, votes) => sum + votes, 0);

export function DefectionPoll({ initial, home = false }: { initial: PollBoard; home?: boolean }) {
  const { lang, locale, copy, tr } = useLang();
  const [samples, setSamples] = useState(true);
  const panel = useRef<HTMLElement>(null);
  const [board, setBoard] = useState(initial);
  const zh = lang === "zh";
  const [voted, setVoted] = useState<PollChoice>();
  const [pending, setPending] = useState(true);
  const [failed, setFailed] = useState(false);
  const refresh = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      const previous = localStorage.getItem(storageKey);
      if (isPollChoice(previous)) setVoted(previous);
    } catch { /* Storage may be blocked. */ }
    setPending(false);
  }, []);

  useEffect(() => {
    if (pending || !panel.current) return;
    let visible = false;
    async function update() {
      if (!visible || document.hidden) return;
      refresh.current?.abort();
      const controller = new AbortController();
      refresh.current = controller;
      try {
        const res = await fetch("/api/poll", { cache: "no-store", signal: controller.signal });
        if (!res.ok) return;
        const data: PollBoard = await res.json();
        if (!controller.signal.aborted) setBoard(data);
      } catch { /* Keep the last confirmed counts when offline. */ }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) void update();
    });
    observer.observe(panel.current);
    const timer = window.setInterval(update, 30_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
      refresh.current?.abort();
    };
  }, [pending]);

  async function vote(choice: PollChoice) {
    if (pending || voted) return;
    refresh.current?.abort();
    setPending(true);
    setFailed(false);
    try {
      const res = await fetch("/api/poll", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ choice }),
      });
      if (!res.ok) throw new Error("Vote rejected");
      setBoard(await res.json());
      setVoted(choice);
      try { localStorage.setItem(storageKey, choice); } catch { /* The server recorded the vote. */ }
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  const total = board.total + (samples ? sampleTotal : 0);
  const count = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
  const label = (choice: PollChoice) => choice === "other" ? tr(zh ? "其他工具" : "Other tools") : POLL_LABELS[choice];
  const title = home ? (tr(zh ? "不用 Claude，你用什么？" : "What would you use instead?")) : copy.pollTitle;
  return (
    <section id={home ? "alternatives" : undefined} ref={panel} className="defection-poll" aria-label={title}>
      <div className="roast-head">
        <h2>{title}</h2>
        <p>{home ? (tr(zh ? "投给你的首选。已经换过工具？来聊聊哪一步最麻烦。" : "Vote for your first choice. Already switched? Tell us what was hardest to move.")) : copy.pollLead}</p>
        {home && <div className="module-actions"><a href="#join">{tr(zh ? "分享换工具的经历" : "Share your experience")} ↗</a><ShareX card="vote" /></div>}
      </div>
      <div>
        <div className="poll-summary">
          <div>{tr(zh ? "总票数" : "Total votes")} <strong>{count.format(total)}</strong></div>
          <div>{tr(zh ? "用户投票" : "User votes")} <b>{count.format(board.total)}</b></div>
          <label>
            <input type="checkbox" checked={samples} onChange={e => setSamples(e.target.checked)} />
            {tr(zh ? "计入模拟票" : "Include sample votes")} <b>{count.format(sampleTotal)}</b>
          </label>
        </div>
        <ul className="poll-list">
          {board.choices.map(({ choice, votes }) => {
            const shown = votes + (samples ? sampleVotes[choice] : 0);
            const share = total ? shown / total : 0;
            const selected = voted === choice;
            return (
              <li key={choice}>
                <button type="button" className="poll-choice" onClick={() => void vote(choice)}
                  disabled={pending || !!voted} data-selected={selected}>
                  <span className="poll-brand">
                    {choice === "other" ?
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>
                      </svg> :
                      <img src={`/models/${choice}.svg`} alt="" width="22" height="22" />}
                    <bdi>{label(choice)}</bdi>
                    {selected && <span aria-hidden="true">✓</span>}
                  </span>
                  <span className="poll-numbers">
                    <bdi>{count.format(shown)}{zh && " 票"}</bdi>
                    <bdi>{percent.format(share)}</bdi>
                  </span>
                  <span className="poll-track" aria-hidden="true">
                    <span style={{ width: `${share * 100}%` }} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {!home && <p className="poll-saved">{copy.pollSaved} ${board.savedUsd.toLocaleString("en-US")}{copy.pollMonth}</p>}
        <div role="status">
          {voted ? <p className="poll-note">{tr(zh ? "我的选择" : "My vote")} · <bdi>{label(voted)}</bdi></p> : failed && (
            <p className="poll-note">{tr(zh ? "投票未成功，请稍后重试。" : "Vote failed. Please try again later.")}</p>
          )}
        </div>
      </div>
    </section>
  );
}
