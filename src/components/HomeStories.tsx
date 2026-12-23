"use client";

import { XCampaign } from "./XCampaign";
import { RefundLetter } from "./HomeVoices";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { issues } from "@/lib/boycott";
import type { RefundCase } from "@/lib/refund-ledger";
import { xIntent } from "@/lib/x-share";
import { issuePath, shareUrl } from "@/lib/social-preview";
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
  const { lang } = useLang();
  const zh = lang === "zh";
  const site = useSiteUrl();
  const lastPrint = useRef<InkPoint[]>([]);
  const share = new URLSearchParams({
    text: zh ? "Anthropic，封号你说了算，剩下的钱也你说了算？ #DeClaude" : "Anthropic, you decide who gets cut off. You decide who gets a refund too? #DeClaude",
    url: shareUrl(site, lang),
  });

  return (
    <div className="feature">
      <section className="charges" aria-labelledby="charge-title">
        <h1 id="charge-title">Anthropic &amp; Claude <em>{zh ? "罪状清单" : "The Charges"}</em></h1>
        <p>{zh
          ? "Anthropic，收钱的时候你倒是痛快。这十个问题，敢不敢也痛快点回答？"
          : "Anthropic, you’re quick to take our money. How about some straight answers?"}</p>
        <ol className="issue-links">
          {issues.map((issue, index) => (
            <li key={issue.id}>
              <a href={issuePath(issue.id, lang)}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <strong>{issue[lang].title}</strong>
                <small>{issue[lang].brief}</small>
              </a>
              <a className="charge-share" target="_blank" rel="noopener noreferrer" href={xIntent(`Anthropic, ${issue[lang].title}`, `https://declaude.wtf${issuePath(issue.id, lang)}`)} aria-label={zh ? `在 X 发声 · ${issue[lang].title}` : `Post on X · ${issue[lang].title}`}>𝕏</a>
            </li>
          ))}
        </ol>
        <div className="feature-links">
          <a href="#join">{zh ? "写我的抵制宣言" : "Write my protest"} ↓</a>
          <Link href="/reading#accountability">{zh ? "凭什么这么说？看证据" : "Show me the evidence"} ↗</Link>
          <a href="#refund-game">{zh ? "体验模拟退款" : "Try the refund simulator"} ↓</a>
        </div>
      </section>

      <XCampaign />
      {voices}

      <section className="spread" id="refund-cases" tabIndex={-1}>
        <div className="feature-text">
          <h2>{zh ? "钱退了吗？" : <>Did they<br />get it back?</>}</h2>
          <p>{zh ? "一条吐槽往往停在最生气的那天。我们还想知道，后来客服回了吗，钱到账了吗？" : "Most posts end on the angriest day. We follow what happened next, from the first reply to the last dollar."}</p>
          {refunds.length > 0 && <RefundRows rows={refunds} />}
          <div className="feature-actions">
            <Link className="primary" href="/refunds">{zh ? "查看退款台账" : "View reports"} ↗</Link>
            <Link href="#join">{zh ? "在 𝕏 分享经历" : "Post on 𝕏"}</Link>
          </div>
          <div className="feature-links">
            <a href="/wall">{zh ? "看 𝕏 精选" : "See X highlights"} ↗</a>
          </div>
          <RefundLetter />
        </div>
        <InkArt art="ledger" lastPrint={lastPrint} />
      </section>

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

      <section className="spread" id="after-the-joke" tabIndex={-1}>
        <div className="feature-text">
          <h2>{zh ? <>为什么抵制<br />Claude？</> : <>Why boycott<br />Claude?</>}</h2>
          <p>{zh
            ? "封号你来判，退款你来算，连我们写的代码算不算跟你抢生意，也要猜你的意思。那下一笔钱付不付，总该我们说了算。先停续费。"
            : "You decide who gets cut off. You decide who gets a refund. We still get to decide who gets our next payment. Pause your renewal."}</p>
          <div className="feature-actions">
            <Link className="primary" href="/reading#accountability">{zh ? "读完整立场" : "Read our case"} ↗</Link>
            <Link href="/reading#sources">{zh ? "推荐阅读" : "Further reading"}</Link>
          </div>
          {children}
        </div>
        <InkArt art="phone" lastPrint={lastPrint} />
      </section>
      {poll}
    </div>
  );
}
