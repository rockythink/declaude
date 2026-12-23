"use client";

import { useEffect, useRef, useState } from "react";
import { POLL_LABELS, isPollChoice, type PollBoard, type PollChoice } from "@/lib/poll-shared";
import { useLang } from "./LangProvider";

const storageKey = "dc_poll_individual";

export function DefectionPoll({ initial, home = false }: { initial: PollBoard; home?: boolean }) {
  const { lang, copy, tr } = useLang();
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
    if (home) return;
    const controller = new AbortController();
    refresh.current = controller;
    void fetch("/api/poll", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PollBoard | null) => {
        if (data && !controller.signal.aborted) setBoard(data);
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [home]);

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

  const title = home ? (tr(zh ? "不用 Claude，你用什么？" : "What would you use instead?")) : copy.pollTitle;
  return (
    <section className="defection-poll" aria-label={title}>
      <div className="roast-head">
        <h2>{title}</h2>
        <p>{home ? (tr(zh ? "投给你的首选。已经换过工具？来聊聊哪一步最麻烦。" : "Vote for your first choice. Already switched? Tell us what was hardest to move.")) : copy.pollLead}</p>
        {home && <a href="#join">{tr(zh ? "分享换工具的经历" : "Share your experience")} ↗</a>}
      </div>
      <div>
        <ul className="poll-list">
          {board.choices.map((item) => (
            <li key={item.choice}>
              <button type="button" className="poll-choice" onClick={() => void vote(item.choice)} disabled={pending || !!voted} data-selected={voted === item.choice}>
                <span className="poll-brand" dir="ltr">
                  <img src={`/models/${item.choice}.svg`} alt="" width="22" height="22" />
                  {POLL_LABELS[item.choice]}
                </span>
                {!home && <b>{item.pct}% · {item.votes}</b>}
              </button>
              {!home && <i style={{ width: `${Math.max(2, item.pct)}%` }} />}
            </li>
          ))}
        </ul>
        {!home && <p className="poll-saved">{copy.pollSaved} ${board.savedUsd.toLocaleString("en-US")}{copy.pollMonth}</p>}
        <div role="status">
          {voted ? <p className="poll-note">{copy.pollVoted} · <bdi>{POLL_LABELS[voted]}</bdi></p> : failed && (
            <p className="poll-note">{tr(zh ? "投票未成功，请稍后重试。" : "Vote failed. Please try again later.")}</p>
          )}
        </div>
      </div>
    </section>
  );
}
