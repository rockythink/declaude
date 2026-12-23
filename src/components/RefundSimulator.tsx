"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";

const steps = [
  {
    zh: ["扣款成功，", "退款呢？", "假设你刚给 Claude 付了 250 美元。来模拟客服窗口，试试能退回多少。", "申请退款"],
    en: ["Paid in full.", "Refund?", "Imagine paying $250 for Claude. Now try getting it back from our mock support desk.", "Request refund"],
  },
  {
    zh: ["申请收到，", "钱先留下。", "为了您的资金安全，我们决定替您保管这 250 美元。", "转人工"],
    en: ["Request", "denied.", "For your financial safety, we’ve decided to keep your $250.", "Ask a human"],
  },
  {
    zh: ["人工接通，", "也下班了。", "本次对话已结束。您可以重新开单，再听一遍。", "重新开单"],
    en: ["Agent joined.", "Agent left.", "This ticket is closed. Reopen it to hear the same thing again.", "Reopen ticket"],
  },
];

export function RefundSimulator() {
  const { lang, tr } = useLang();
  const [step, setStep] = useState(0);
  const [line, punchline, reply, action] = steps[step][lang].map(tr);
  return (
    <>
      <h2 key={line} className="kinetic-title">
        <span><b>{line}</b></span>
        <span><em>{punchline}</em></span>
      </h2>
      <p key={reply}>{reply}</p>
      <div className="feature-actions" data-step={step}>
        <button type="button" className="primary" onClick={() => setStep((current) => (current + 1) % steps.length)}>{action} →</button>
        <a href="#refund-cases">{tr(lang === "zh" ? "别人退到了吗？" : "See user reports")} ↓</a>
      </div>
    </>
  );
}
