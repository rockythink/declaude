"use client";

import { ShareX } from "@/components/ShareX";
import Link from "next/link";
import { useState } from "react";
import { formatUsd } from "@/lib/format";
import {
  outstandingCents, refundKinds, refundStatuses,
  type RefundCase, type RefundEntry, type RefundKind, type RefundStatus, type RefundTotals,
} from "@/lib/refund-ledger";
import { useLang } from "./LangProvider";

const registerPath = "/#join";

function displayDate(value: string) {
  return value.slice(0, 10);
}

export function LedgerTotals({ totals }: { totals: RefundTotals }) {
  const { lang, tr } = useLang();
  const zh = lang === "zh";
  return (
    <aside className="campaign-ledger" aria-label={tr(zh ? "台账汇总" : "Ledger totals")}>
      <p className="ledger-heading">{tr(zh ? "退款台账" : "Refund ledger")}</p>
      <dl>
        <div className="ledger-total">
          <dt>{tr(zh ? "归档时未退 · USD" : "At last update · USD")}</dt>
          <dd>{totals.amountCount === 0 ? "—" : formatUsd(totals.outstandingCents)}</dd>
        </div>
        <div className="ledger-count">
          <dt>{tr(zh ? "已登记记录" : "Reports filed")}</dt>
          <dd>{totals.count.toLocaleString("en-US")}</dd>
        </div>
      </dl>
      <p className="ledger-note">
        {zh ? `${totals.amountCount} 条记录填写了金额。数据由用户自报。` : `${totals.amountCount} · ${tr("Reports with an amount. Figures are self-reported.")}`}
      </p>
    </aside>
  );
}

export function RefundRows({ rows, filtered = false }: { rows: RefundCase[]; filtered?: boolean }) {
  const { lang, tr } = useLang();
  const zh = lang === "zh";
  if (rows.length === 0) {
    return <p className="refund-empty">{filtered
      ? (tr(zh ? "没有符合筛选条件的记录。" : "No reports match these filters."))
      : (tr(zh ? "台账还没有公开记录。" : "No public reports yet."))}</p>;
  }
  return (
    <ul className="refund-rows">
      {rows.map((refund) => {
        const outstanding = outstandingCents(refund);
        return (
          <li key={refund.id}>
            <Link href={`/refunds/${refund.id}`} className="refund-row">
              <div>
                <span className="refund-kind">{tr(refundKinds[refund.kind][lang])}</span>
                <p>{refund.latest.body}</p>
                <small>{refund.author} · {tr(zh ? "更新于" : "Updated")} {displayDate(refund.updatedAt)}</small>
              </div>
              <div className="refund-row-data">
                <span className={`refund-status status-${refund.latest.status}`}>{tr(refundStatuses[refund.latest.status][lang])}</span>
                <strong>{outstanding === null ? "—" : formatUsd(outstanding)}</strong>
                <small>{tr(zh ? "归档时未退" : "Outstanding")}</small>
              </div>
            </Link>
            <ShareX path={`/refunds/${refund.id}`} title={tr(refundKinds[refund.kind][lang])} />
          </li>
        );
      })}
    </ul>
  );
}

type Filters = { kind: RefundKind | null; status: RefundStatus | null; page: number };

export function RefundList({ rows, totals, filters, hasMore }: {
  rows: RefundCase[];
  totals: RefundTotals;
  filters: Filters;
  hasMore: boolean;
}) {
  const { lang, tr } = useLang();
  const zh = lang === "zh";
  function pageHref(page: number) {
    const params = new URLSearchParams({ page: String(page) });
    if (filters.kind) params.set("kind", filters.kind);
    if (filters.status) params.set("status", filters.status);
    return `/refunds?${params}`;
  }
  return (
    <>
      <section className="campaign-intro ledger-intro">
        <div className="campaign-copy">
          <h1>{tr(zh ? "退款台账" : "Refund ledger")}</h1>
          <ShareX path="/refunds" title={tr(zh ? "退款台账" : "Refund ledger")} />
          <p className="campaign-description">
            {tr(zh ? "查阅 Claude 账号停用、订阅与扣费争议的处理进展。历史台账只读。新的经历请在 𝕏 带上 #DeClaude，跟进时回复原帖并保留标签。" : "Follow refund disputes over Claude account suspensions, subscriptions and charges. This archive is read-only. Post updates as replies on X with #DeClaude.")}
          </p>
          <div className="campaign-actions">
            <Link href={registerPath} className="btn">{tr(zh ? "在 𝕏 分享退款经历" : "Share a refund story on X")} ↗</Link>
          </div>
        </div>
        <LedgerTotals totals={totals} />
      </section>
      {(totals.count > 0 || filters.kind || filters.status) && (
      <form className="refund-filters" method="get">
        <label>{tr(zh ? "问题类型" : "Issue")}
          <select name="kind" defaultValue={filters.kind ?? ""}>
            <option value="">{tr(zh ? "全部类型" : "All issues")}</option>
            {Object.entries(refundKinds).map(([key, labels]) => <option key={key} value={key}>{tr(labels[lang])}</option>)}
          </select>
        </label>
        <label>{tr(zh ? "退款状态" : "Refund status")}
          <select name="status" defaultValue={filters.status ?? ""}>
            <option value="">{tr(zh ? "全部状态" : "All statuses")}</option>
            {Object.entries(refundStatuses).map(([key, labels]) => <option key={key} value={key}>{tr(labels[lang])}</option>)}
          </select>
        </label>
        <button className="btn ghost" type="submit">{tr(zh ? "筛选" : "Filter")}</button>
        {(filters.kind || filters.status) && <Link href="/refunds">{tr(zh ? "清除筛选" : "Clear filters")}</Link>}
      </form>
      )}
      <RefundRows rows={rows} filtered={Boolean(filters.kind || filters.status || filters.page > 1)} />
      {filters.page > 1 || hasMore ? (
        <nav className="refund-pages" aria-label={tr(zh ? "页码" : "Pages")}>
          {filters.page > 1 && <Link href={pageHref(filters.page - 1)}>{tr(zh ? "← 上一页" : "← Previous")}</Link>}
          {hasMore && <Link href={pageHref(filters.page + 1)}>{tr(zh ? "下一页 →" : "Next →")}</Link>}
        </nav>
      ) : null}
      <p className="ledger-reading">
        {tr(zh ? "一笔退款争议，怎样才算说清楚？" : "What would a well-explained refund decision look like?")}{" "}
        <Link href="/reading?issue=refund-terms#refund-terms">{tr(zh ? "读本站评论" : "Read our editorial")} ↗</Link>
      </p>
    </>
  );
}

export function RefundDetail({ refund, entries }: { refund: RefundCase; entries: RefundEntry[] }) {
  const { lang, tr } = useLang();
  const zh = lang === "zh";
  const [copied, setCopied] = useState(false);
  const outstanding = outstandingCents(refund);
  return (
    <div className="refund-content">
      <Link className="refund-back" href="/refunds">{tr(zh ? "← 退款台账" : "← Refund ledger")}</Link>
      <header className="refund-detail-head">
        <p className="refund-kind">{refund.author} · {tr(zh ? "发生于" : "Issue date")} {refund.occurredOn}</p>
        <h1>{tr(refundKinds[refund.kind][lang])}</h1>
        <span className={`refund-status status-${refund.latest.status}`}>{tr(refundStatuses[refund.latest.status][lang])}</span>
        <dl className="refund-breakdown">
          {[
            [tr(zh ? "申请退款" : "Requested"), refund.requestedCents],
            [tr(zh ? "累计已退" : "Refunded"), refund.latest.refundedCents],
            [tr(zh ? "归档时未退" : "Outstanding"), outstanding],
          ].map(([label, amount]) => (
            <div key={label}><dt>{label}</dt><dd>{typeof amount === "number" ? formatUsd(amount) : "—"}</dd></div>
          ))}
        </dl>
        <ShareX path={`/refunds/${refund.id}`} title={tr(refundKinds[refund.kind][lang])} />
        <button type="button" className="refund-share" onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.href);
            setCopied(true);
          } catch {
            window.prompt(tr(zh ? "复制记录链接" : "Copy report link"), location.href);
          }
        }}>{copied ? (tr(zh ? "已复制链接" : "Link copied")) : (tr(zh ? "复制记录链接" : "Copy report link"))}</button>
      </header>
      <section className="editorial-section">
        <h2>{tr(zh ? "处理时间线" : "Case timeline")}</h2>
        <ol className="refund-timeline">
          {entries.map((entry) => (
            <li key={entry.version}>
              <p className="refund-kind"><time dateTime={entry.createdAt}>{displayDate(entry.createdAt)}</time> · {tr(refundStatuses[entry.status][lang])}
                {entry.refundedCents !== null && entry.refundedCents > 0 ? ` · ${tr(zh ? "累计已退" : "Refunded")} ${formatUsd(entry.refundedCents)}` : ""}
              </p>
              <p className="refund-body">{entry.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
