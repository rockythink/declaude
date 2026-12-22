"use client";

import { useEffect, useState } from "react";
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

export function DefectionPoll({ initial }: { initial: PollBoard }) {
  const { lang } = useLang();
  const copy = t(lang);
  const [board, setBoard] = useState(initial);
  const [voted, setVoted] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    setVoted(window.localStorage.getItem("bw_poll") === "1");
    void fetch("/api/poll", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PollBoard | null) => {
        if (data) setBoard(data);
      })
      .catch(() => undefined);
  }, []);

  async function vote(choice: PollChoice) {
    if (voted) {
      setNote(copy.pollAgain);
      return;
    }
    const res = await fetch("/api/poll", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ choice }),
    });
    if (!res.ok) return;
    const data = (await res.json()) as PollBoard;
    setBoard(data);
    window.localStorage.setItem("bw_poll", "1");
    setVoted(true);
    setNote(copy.pollVoted);
  }

  return (
    <section className="defection-poll" aria-label={copy.pollTitle}>
      <div className="roast-head">
        <h2>{copy.pollTitle}</h2>
        <p>{copy.pollLead}</p>
      </div>
      <ul className="poll-list">
        {board.choices.map((item) => (
          <li key={item.choice}>
            <button type="button" className="poll-choice" onClick={() => void vote(item.choice)} disabled={voted}>
              <span>{LABELS[item.choice][lang]}</span>
              <b>
                {item.pct}% · {item.votes}
              </b>
            </button>
            <i style={{ width: `${Math.max(2, item.pct)}%` }} />
          </li>
        ))}
      </ul>
      <p className="poll-saved">
        {copy.pollSaved} ${board.savedUsd.toLocaleString("en-US")}
        {copy.pollMonth}
      </p>
      {note ? <p className="poll-note">{note}</p> : null}
    </section>
  );
}
