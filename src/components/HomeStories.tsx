"use client";

import Link from "next/link";
import type { RefundCase } from "@/lib/refund-ledger";
import { useLang } from "./LangProvider";
import { RefundRows } from "./RefundViews";

export function RefundStories({ refunds }: { refunds: RefundCase[] }) {
  const zh = useLang().lang === "zh";
  return (
    <section className="home-story refund-story" id="refund-cases" tabIndex={-1} aria-labelledby="refund-cases-title">
      <h2 id="refund-cases-title">{zh ? "现实中，最后退了吗？" : "Did anyone get their money back?"}</h2>
      <p>{zh
        ? "退款台账收录用户自述。等回复、退了一部分、全额到账，都可以回来更新。"
        : "The ledger tracks self-reported outcomes, from waiting for a reply to receiving a full refund. Contributors can return with updates."}</p>
      {refunds.length > 0 && <RefundRows rows={refunds} />}
      <div className="story-actions">
        {refunds.length > 0 ? (
          <>
            <Link className="story-link" href="/refunds">{zh ? "查完整台账" : "Browse the ledger"} ↗</Link>
            <Link href="/refunds/new">{zh ? "也说说我的经历" : "Share my experience"}</Link>
          </>
        ) : (
          <>
            <Link className="story-link" href="/refunds/new">{zh ? "登记退款经历" : "File a refund report"} ↗</Link>
            <Link href="/refunds">{zh ? "查看公开台账" : "View the public ledger"}</Link>
          </>
        )}
      </div>
    </section>
  );
}

export function AfterTheJoke() {
  const zh = useLang().lang === "zh";
  return (
    <section className="home-story reading-story" id="after-the-joke" tabIndex={-1} aria-labelledby="after-the-joke-title">
      <h2 id="after-the-joke-title">{zh ? "一句「出于安全考虑」，够吗？" : "What should we ask beyond the joke?"}</h2>
      <p>{zh
        ? "账号突然停用，用户最想知道的是触发了哪条规则、怎样申请复核。再往前一步，谁来决定 AI 公司该把限制划在哪里？"
        : "When someone only hears “for safety reasons,” it’s hard to know what to include in an appeal. Which rule applies, and what is the path to a review?"}</p>
      <div className="story-actions">
        <Link className="story-link" href="/reading#accountability">{zh ? "读本站评论" : "Read our editorial"} ↗</Link>
        <Link href="/reading#sources">{zh ? "看政策与原始资料" : "See policies and sources"}</Link>
      </div>
    </section>
  );
}
