"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { t } from "@/lib/copy";
import { downloadCanvas, drawShareCard } from "@/lib/share-card";
import { useLang } from "./LangProvider";

type Line = { from: "you" | "fin"; text: string };

const RULES: { keys: string[]; zh: string; en: string }[] = [
  {
    keys: ["退款", "refund", "250", "退钱"],
    zh: "感谢您的耐心。退款可能影响账户安全评估，因此当前无法办理。",
    en: "Thank you for your patience. A refund could affect the account safety review, so it cannot be processed.",
  },
  {
    keys: ["原因", "why", "为什么", "reason"],
    zh: "该决定由安全系统作出。具体原因属于内部评估，不便披露。",
    en: "The decision came from the safety system. The specific reason is an internal assessment and cannot be shared.",
  },
  {
    keys: ["人工", "human", "客服"],
    zh: "人工通道目前繁忙。为了保护双方时间，本次对话将继续由我处理。",
    en: "Human support is busy. To protect everyone's time, I will continue handling this conversation.",
  },
  {
    keys: ["律师", "lawyer", "chargeback", "拒付", "银行"],
    zh: "我们理解您的 concern。任何外部争议都不会改变当前的安全结论。",
    en: "We understand the concern. An outside dispute does not change the current safety conclusion.",
  },
];

export function FinChat() {
  const { lang } = useLang();
  const copy = t(lang);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const [closed, setClosed] = useState(false);
  const turns = lines.filter((line) => line.from === "you").length;
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [lines, open, lang]);

  const greeting = useMemo(
    () =>
      lang === "zh"
        ? "您好，我是 Fin。退款、封号和申诉都可以问我，然后我会礼貌地结束对话。"
        : "Hi, I'm Fin. Ask about refunds, bans, or appeals, and I will politely close the conversation.",
    [lang],
  );

  function replyFor(text: string) {
    const lower = text.toLowerCase();
    const hit = RULES.find((rule) => rule.keys.some((key) => lower.includes(key)));
    if (hit) return lang === "zh" ? hit.zh : hit.en;
    return lang === "zh"
      ? "您的请求已记录。根据当前政策，我们无法提供进一步说明。"
      : "Your request is recorded. Under the current policy, we cannot provide further detail.";
  }

  function send() {
    const text = draft.trim();
    if (!text || closed) return;
    const nextTurns = turns + 1;
    const next: Line[] = [...lines, { from: "you", text }, { from: "fin", text: replyFor(text) }];
    if (nextTurns >= 5) {
      next.push({ from: "fin", text: copy.finClosed });
      setClosed(true);
    }
    setLines(next);
    setDraft("");
  }

  function reset() {
    setLines([]);
    setDraft("");
    setClosed(false);
  }

  function exportPng() {
    const canvas = drawShareCard({
      kicker: copy.finTitle,
      title: copy.finClosed,
      score: "$0.00",
      lines: lines.slice(-6).map((line) => `${line.from === "you" ? "You" : "Fin"}: ${line.text}`),
      footer: copy.shareFooter,
    });
    downloadCanvas(canvas, "DeClaude-fin-ticket.png");
  }

  return (
    <div className="fin-dock">
      {open ? (
        <section className="fin-panel" aria-label={copy.finTitle}>
          <header>
            <div>
              <b>{copy.finTitle}</b>
              <span>{copy.finLead}</span>
            </div>
            <button type="button" className="text-btn" onClick={() => setOpen(false)}>
              ×
            </button>
          </header>
          <div className="fin-log" ref={logRef}>
            <p className="fin">{greeting}</p>
            {lines.map((line, index) => (
              <p key={`${line.from}-${index}`} className={line.from}>
                {line.text}
              </p>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={copy.finPlaceholder}
              disabled={closed}
              maxLength={200}
            />
            <button type="submit" className="btn" disabled={closed}>
              {copy.finSend}
            </button>
          </form>
          <div className="fin-actions">
            <button type="button" className="chip" onClick={reset}>
              {copy.finReset}
            </button>
            <button type="button" className="chip" onClick={exportPng}>
              {copy.finExport}
            </button>
          </div>
        </section>
      ) : null}
      <button type="button" className="fin-bubble" onClick={() => setOpen((value) => !value)}>
        {copy.finOpen}
      </button>
    </div>
  );
}
