"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/copy";
import type { PollBoard, PollChoice } from "@/lib/poll-shared";
import { useLang } from "./LangProvider";

const LABELS: Record<PollChoice, { zh: string; en: string }> = {
  codex: { zh: "Codex / ChatGPT", en: "Codex / ChatGPT" },
  grok: { zh: "Grok", en: "Grok" },
  cursor: { zh: "Cursor", en: "Cursor" },
  gemini: { zh: "Gemini", en: "Gemini" },
  deepseek: { zh: "DeepSeek / 国产模型", en: "DeepSeek / other CN models" },
  local: { zh: "本地开源模型", en: "Local open models" },
};

export function DefectionPoll({ initial, home = false }: { initial: PollBoard; home?: boolean }) {
  const { lang } = useLang();
  const copy = t(lang);
  const [board, setBoard] = useState(initial);
  const zh = lang === "zh";
  const [voted, setVoted] = useState(false);
  const [pending, setPending] = useState(true);
  const [failed, setFailed] = useState(false);
  const refresh = useRef<AbortController | null>(null);

  useEffect(() => {
    setVoted(window.localStorage.getItem("bw_poll") === "1");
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
      setVoted(true);
      window.localStorage.setItem("bw_poll", "1");
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  const title = home ? (zh ? "不用 Claude，你用什么？" : "What would you use instead?") : copy.pollTitle;
  return (
    <section className="defection-poll" aria-label={title}>
      <div className="roast-head">
        <h2>{title}</h2>
        <p>{home ? (zh ? "投给你的首选。已经换过工具？来聊聊哪一步最麻烦。" : "Vote for your first choice. Already switched? Tell us what was hardest to move.") : copy.pollLead}</p>
        {home && <a href="#join">{zh ? "分享换工具的经历" : "Share your experience"} ↗</a>}
      </div>
      <div>
        <ul className="poll-list">
          {board.choices.map((item) => (
            <li key={item.choice}>
              <button type="button" className="poll-choice" onClick={() => void vote(item.choice)} disabled={pending || voted}>
                <span>{LABELS[item.choice][lang]}</span>
                {!home && <b>{item.pct}% · {item.votes}</b>}
              </button>
              {!home && <i style={{ width: `${Math.max(2, item.pct)}%` }} />}
            </li>
          ))}
        </ul>
        {!home && <p className="poll-saved">{copy.pollSaved} ${board.savedUsd.toLocaleString("en-US")}{copy.pollMonth}</p>}
        <div role="status">
          {voted ? <p className="poll-note">{copy.pollVoted}</p> : failed && (
            <p className="poll-note">{zh ? "投票未成功，请稍后重试。" : "Vote failed. Please try again later."}</p>
          )}
        </div>
      </div>
    </section>
  );
}
