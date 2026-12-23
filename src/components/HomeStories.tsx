"use client";

import { XCampaign } from "./XCampaign";
import { RefundLetter } from "./HomeVoices";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { Charges } from "./Charges";
import type { RefundCase } from "@/lib/refund-ledger";
import { shareUrl } from "@/lib/social-preview";
import { useSiteUrl } from "@/lib/use-site-url";
import { useLang } from "./LangProvider";
import { RefundRows } from "./RefundViews";
import { InkArt, type InkPoint } from "./InkArt";
import { RefundSimulator } from "./RefundSimulator";

export function HomeStories({ refunds, poll, children, voices }: {
  voices: ReactNode;
  refunds: RefundCase[];
  poll: ReactNode;
  children: ReactNode;
}) {
  const { lang, locale, tr } = useLang();
  const zh = lang === "zh";
  const site = useSiteUrl();
  const lastPrint = useRef<InkPoint[]>([]);
  const share = new URLSearchParams({
    text: tr(zh ? "Anthropic，封号你说了算，剩下的钱也你说了算？ #DeClaude" : "Anthropic, you decide who gets cut off. You decide who gets a refund too? #DeClaude"),
    url: shareUrl(site, locale),
  });

  return (
    <div className="feature">
      <Charges />
      <XCampaign />
      {voices}

      <section className="spread" id="refund-cases" tabIndex={-1}>
        <div className="feature-text">
          <h2>{tr(zh ? "钱退了吗？" : "Did they get it back?")}</h2>
          <p>{tr(zh ? "一条吐槽往往停在最生气的那天。我们还想知道，后来客服回了吗，钱到账了吗？" : "Most posts end on the angriest day. We follow what happened next, from the first reply to the last dollar.")}</p>
          {refunds.length > 0 && <RefundRows rows={refunds} />}
          <div className="feature-actions">
            <Link className="primary" href="/refunds">{tr(zh ? "查看退款台账" : "View reports")} ↗</Link>
            <a href="#join">{tr(zh ? "在 𝕏 分享经历" : "Post on 𝕏")}</a>
          </div>
          <div className="feature-links">
            <a href="/wall">{tr(zh ? "看 𝕏 精选" : "See X highlights")} ↗</a>
          </div>
          <RefundLetter />
        </div>
        <InkArt art="ledger" lastPrint={lastPrint} />
      </section>

      <section className="spread" data-scene="live" id="refund-game">
        <div className="feature-text">
          <div className="desk-scene" aria-live="polite"><RefundSimulator /></div>
          <div className="feature-links">
            <a href="#roast">{tr(zh ? "去游乐场" : "Play a game")} ↗</a>
            {site && <a target="_blank" rel="noopener noreferrer" href={`https://x.com/intent/tweet?${share}`}>{tr(zh ? "分享到 𝕏" : "Share on 𝕏")} ↗</a>}
          </div>
        </div>
        <InkArt art="receipt" lastPrint={lastPrint} />
      </section>

      <section className="spread" id="after-the-joke" tabIndex={-1}>
        <div className="feature-text">
          <h2>{tr(zh ? "为什么抵制 Claude？" : "Why boycott Claude?")}</h2>
          <p>{tr(zh
            ? "封号你来判，退款你来算，连我们写的代码算不算跟你抢生意，也要猜你的意思。那下一笔钱付不付，总该我们说了算。先停续费。"
            : "You decide who gets cut off. You decide who gets a refund. We still get to decide who gets our next payment. Pause your renewal.")}</p>
          <div className="feature-actions">
            <Link className="primary" href="/reading#accountability">{tr(zh ? "读完整立场" : "Read our case")} ↗</Link>
            <Link href="/reading#sources">{tr(zh ? "推荐阅读" : "Further reading")}</Link>
          </div>
          {children}
        </div>
        <InkArt art="phone" lastPrint={lastPrint} />
      </section>
      {poll}
    </div>
  );
}
