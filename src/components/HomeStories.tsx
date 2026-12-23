"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { issues } from "@/lib/boycott";
import type { RefundCase } from "@/lib/refund-ledger";
import { useSiteUrl } from "@/lib/use-site-url";
import { useLang } from "./LangProvider";
import { RefundRows } from "./RefundViews";
import { InkArt, type InkPoint } from "./InkArt";
import { RefundSimulator } from "./RefundSimulator";

export function HomeStories({ refunds, children }: {
  refunds: RefundCase[];
  children: ReactNode;
}) {
  const { lang } = useLang();
  const zh = lang === "zh";
  const site = useSiteUrl();
  const lastPrint = useRef<InkPoint[]>([]);
  const share = new URLSearchParams({
    text: zh ? "扣款成功，退款呢？ #DeClaude" : "Paid. Now where’s my refund? #DeClaude",
    url: `${site}/?lang=${lang}`,
  });

  return (
    <div className="feature">
      <section className="spread" data-scene="live" id="refund-game">
        <div className="feature-text">
          <div className="desk-scene" aria-live="polite"><RefundSimulator /></div>
          <div className="feature-links">
            <a href="#roast">{zh ? "去游乐场" : "Play a game"} ↗</a>
            {site && <a target="_blank" rel="noopener noreferrer" href={`https://x.com/intent/tweet?${share}`}>{zh ? "分享到 𝕏" : "Share on 𝕏"} ↗</a>}
          </div>
        </div>
        <InkArt art="receipt" lastPrint={lastPrint} />
      </section>

      <section className="spread" id="refund-cases" tabIndex={-1}>
        <div className="feature-text">
          <h2>{zh ? "钱退了吗？" : <>Did they<br />get it back?</>}</h2>
          <p>{zh ? "一条吐槽往往停在最生气的那天。我们还想知道，后来客服回了吗，钱到账了吗？" : "Most posts end on the angriest day. We follow what happened next, from the first reply to the last dollar."}</p>
          {refunds.length > 0 && <RefundRows rows={refunds} />}
          <div className="feature-actions">
            <Link className="primary" href="/refunds">{zh ? "查看退款台账" : "View reports"} ↗</Link>
            <Link href="/refunds/new">{zh ? "记录我的经历" : "Share my story"}</Link>
          </div>
          <div className="feature-links">
            <a href="#wall">{zh ? "去吐槽墙聊聊" : "Join the conversation"} ↗</a>
          </div>
        </div>
        <InkArt art="ledger" lastPrint={lastPrint} />
      </section>

      <section className="spread" id="after-the-joke" tabIndex={-1}>
        <div className="feature-text">
          <h2>{zh ? <>为什么抵制<br />Claude？</> : <>Why boycott<br />Claude?</>}</h2>
          <p>{zh
            ? "我们主张暂停续费。一个具体原因是，按 Anthropic 的消费者条款，终止原因可能决定剩余订阅费能否退回。我们认为，用户有权看到理由和计算过程。"
            : "We’re asking subscribers to pause renewals. Under Anthropic’s consumer terms, the reason it ends access can determine whether unused fees come back. We want a clear explanation and an itemized decision."}</p>
          <div className="issue-links">
            {issues.map((issue) => (
              <a key={issue.id} href={`/reading#${issue.id}`}>{issue[lang].title}<span aria-hidden="true">↗</span></a>
            ))}
          </div>
          <div className="feature-actions">
            <Link className="primary" href="/reading#accountability">{zh ? "读完整立场" : "Read our case"} ↗</Link>
            <Link href="/reading#sources">{zh ? "推荐阅读" : "Further reading"}</Link>
          </div>
          {children}
        </div>
        <InkArt art="phone" lastPrint={lastPrint} />
      </section>
    </div>
  );
}
