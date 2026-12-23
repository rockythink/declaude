"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";
import { useSiteUrl } from "@/lib/use-site-url";

const steps = [
  {
    zh: ["申请退款", "已扣款", "请保留此小票，万一有用呢。"],
    en: ["Request refund", "PAID", "Keep your receipt. You never know."],
  },
  {
    zh: ["转人工", "已驳回", "为了您的资金安全，我们决定替您保管。"],
    en: ["Ask a human", "DENIED", "For your financial safety, we’ll keep the money."],
  },
  {
    zh: ["重新开单", "已结单", "您已成功转接人工。人工已下班。"],
    en: ["Reopen ticket", "CLOSED", "You reached a human. They just clocked out."],
  },
];

export function RefundSimulator() {
  const { lang } = useLang();
  const zh = lang === "zh";
  const [step, setStep] = useState(0);
  const [action, status, reply] = steps[step][lang];
  const site = useSiteUrl();
  const share = new URLSearchParams({
    text: zh ? "扣款成功，退款呢？试试 DeClaude 的模拟退款窗口。 #DeClaude" : "Payment successful. Refund? Try the DeClaude refund desk. #DeClaude",
    url: `${site}/?lang=${lang}`,
  });

  return (
    <section className="refund-simulator" id="refund-game" aria-labelledby="refund-heading">
      <div className="sim-copy">
        <p className="sim-caption">{zh ? "Claude 用户吐槽社区" : "Independent satire about Claude"}</p>
        <h1 id="refund-heading">{zh ? "扣款成功，" : "Paid."}<br /><em>{zh ? "退款呢？" : "Refund?"}</em></h1>
        <p className="sim-description">{zh ? "来模拟客服窗口走一趟，看看这笔钱能走多远。" : "Ask our mock support desk for your money back. Good luck."}</p>
        <div className="sim-actions">
          <button type="button" onClick={() => setStep((step + 1) % steps.length)}>{action} <span aria-hidden="true">→</span></button>
          {step === 0
            ? <a href="/#wall">{zh ? "去吐槽墙" : "Visit the wall"} ↗</a>
            : <a href="#refund-cases">{zh ? "别人退到了吗？" : "Did anyone get a refund?"} ↓</a>}
        </div>
      </div>
      <div className="slip-art">
        <div className="paper-receipt" aria-live="polite" aria-atomic="true">
          <div className="receipt-brand">DeClaude <small>{zh ? "模拟小票" : "SIMULATION"}</small></div>
          <div className="receipt-amount">$250.00</div>
          <div className="receipt-print" key={step}>
            <strong>{status}</strong>
            <p>{reply}</p>
          </div>
          <div className="barcode" aria-hidden="true" />
        </div>
      </div>
      {site && <a className="sim-share" target="_blank" rel="noopener noreferrer" href={`https://x.com/intent/tweet?${share}`}>{zh ? "分享到 𝕏" : "Share on 𝕏"} ↗</a>}
    </section>
  );
}
