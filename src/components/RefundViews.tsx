"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { formatUsd } from "@/lib/format";
import {
  outstandingCents, refundKinds, refundStatuses,
  type RefundCase, type RefundEntry, type RefundKind, type RefundStatus, type RefundTotals,
} from "@/lib/refund-ledger";
import { useLang } from "./LangProvider";

const registerPath = "/refunds/new";

function displayDate(value: string) {
  return value.slice(0, 10);
}

export function LedgerTotals({ totals }: { totals: RefundTotals }) {
  const { lang } = useLang();
  const zh = lang === "zh";
  return (
    <aside className="campaign-ledger" aria-label={zh ? "台账汇总" : "Ledger totals"}>
      <p className="ledger-heading">{zh ? "退款台账" : "Refund ledger"}</p>
      <dl>
        <div className="ledger-total">
          <dt>{zh ? "当前未退 · USD" : "Outstanding · USD"}</dt>
          <dd>{totals.amountCount === 0 ? "—" : formatUsd(totals.outstandingCents)}</dd>
        </div>
        <div className="ledger-count">
          <dt>{zh ? "已登记记录" : "Reports filed"}</dt>
          <dd>{totals.count.toLocaleString("en-US")}</dd>
        </div>
      </dl>
      <p className="ledger-note">
        {zh ? `${totals.amountCount} 条记录填写了金额。数据由用户自报。` : `${totals.amountCount} reports specify an amount. Figures are self-reported.`}
      </p>
    </aside>
  );
}

export function RefundRows({ rows, filtered = false }: { rows: RefundCase[]; filtered?: boolean }) {
  const { lang } = useLang();
  const zh = lang === "zh";
  if (rows.length === 0) {
    return <p className="refund-empty">{filtered
      ? (zh ? "没有符合筛选条件的记录。" : "No reports match these filters.")
      : (zh ? "台账还没有公开记录。" : "No public reports yet.")}</p>;
  }
  return (
    <ul className="refund-rows">
      {rows.map((refund) => {
        const outstanding = outstandingCents(refund);
        return (
          <li key={refund.id}>
            <Link href={`/refunds/${refund.id}`} className="refund-row">
              <div>
                <span className="refund-kind">{refundKinds[refund.kind][lang]}</span>
                <p>{refund.latest.body}</p>
                <small>{refund.author} · {zh ? "更新于" : "Updated"} {displayDate(refund.updatedAt)}</small>
              </div>
              <div className="refund-row-data">
                <span className={`refund-status status-${refund.latest.status}`}>{refundStatuses[refund.latest.status][lang]}</span>
                <strong>{outstanding === null ? "—" : formatUsd(outstanding)}</strong>
                <small>{zh ? "当前未退" : "Outstanding"}</small>
              </div>
            </Link>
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
  const { lang } = useLang();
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
          <h1>{zh ? "退款台账" : "Refund ledger"}</h1>
          <p className="campaign-description">
            {zh ? "查阅 Claude 账号停用、订阅与扣费争议的处理进展。每条记录对应一笔由用户登记的退款争议。" : "Follow refund disputes over Claude account suspensions, subscriptions and charges. Each case is a report filed by a user."}
          </p>
          <div className="campaign-actions">
            <Link href={registerPath} className="btn">{zh ? "登记退款经历" : "File a refund report"} ↗</Link>
          </div>
        </div>
        <LedgerTotals totals={totals} />
      </section>
      {(totals.count > 0 || filters.kind || filters.status) && (
      <form className="refund-filters" method="get">
        <label>{zh ? "问题类型" : "Issue"}
          <select name="kind" defaultValue={filters.kind ?? ""}>
            <option value="">{zh ? "全部类型" : "All issues"}</option>
            {Object.entries(refundKinds).map(([key, labels]) => <option key={key} value={key}>{labels[lang]}</option>)}
          </select>
        </label>
        <label>{zh ? "退款状态" : "Refund status"}
          <select name="status" defaultValue={filters.status ?? ""}>
            <option value="">{zh ? "全部状态" : "All statuses"}</option>
            {Object.entries(refundStatuses).map(([key, labels]) => <option key={key} value={key}>{labels[lang]}</option>)}
          </select>
        </label>
        <button className="btn ghost" type="submit">{zh ? "筛选" : "Filter"}</button>
        {(filters.kind || filters.status) && <Link href="/refunds">{zh ? "清除筛选" : "Clear filters"}</Link>}
      </form>
      )}
      <RefundRows rows={rows} filtered={Boolean(filters.kind || filters.status || filters.page > 1)} />
      {filters.page > 1 || hasMore ? (
        <nav className="refund-pages" aria-label={zh ? "页码" : "Pages"}>
          {filters.page > 1 && <Link href={pageHref(filters.page - 1)}>{zh ? "← 上一页" : "← Previous"}</Link>}
          {hasMore && <Link href={pageHref(filters.page + 1)}>{zh ? "下一页 →" : "Next →"}</Link>}
        </nav>
      ) : null}
      <p className="ledger-reading">
        {zh ? "一笔退款争议，怎样才算说清楚？" : "What would a well-explained refund decision look like?"}{" "}
        <Link href="/reading#refund-terms">{zh ? "读本站评论" : "Read our editorial"} ↗</Link>
      </p>
    </>
  );
}

export function RefundDetail({ refund, entries, mine }: { refund: RefundCase; entries: RefundEntry[]; mine: boolean }) {
  const { lang } = useLang();
  const zh = lang === "zh";
  const [copied, setCopied] = useState(false);
  const outstanding = outstandingCents(refund);
  return (
    <div className="refund-content">
      <Link className="refund-back" href="/refunds">{zh ? "← 退款台账" : "← Refund ledger"}</Link>
      <header className="refund-detail-head">
        <p className="refund-kind">{refund.author} · {zh ? "发生于" : "Issue date"} {refund.occurredOn}</p>
        <h1>{refundKinds[refund.kind][lang]}</h1>
        <span className={`refund-status status-${refund.latest.status}`}>{refundStatuses[refund.latest.status][lang]}</span>
        <dl className="refund-breakdown">
          {[
            [zh ? "申请退款" : "Requested", refund.requestedCents],
            [zh ? "累计已退" : "Refunded", refund.latest.refundedCents],
            [zh ? "当前未退" : "Outstanding", outstanding],
          ].map(([label, amount]) => (
            <div key={label}><dt>{label}</dt><dd>{typeof amount === "number" ? formatUsd(amount) : "—"}</dd></div>
          ))}
        </dl>
        <button type="button" className="refund-share" onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.href);
            setCopied(true);
          } catch {
            window.prompt(zh ? "复制记录链接" : "Copy report link", location.href);
          }
        }}>{copied ? (zh ? "已复制链接" : "Link copied") : (zh ? "复制记录链接" : "Copy report link")}</button>
      </header>
      <section className="editorial-section">
        <h2>{zh ? "处理时间线" : "Case timeline"}</h2>
        <ol className="refund-timeline">
          {entries.map((entry) => (
            <li key={entry.version}>
              <p className="refund-kind"><time dateTime={entry.createdAt}>{displayDate(entry.createdAt)}</time> · {refundStatuses[entry.status][lang]}
                {entry.refundedCents !== null && entry.refundedCents > 0 ? ` · ${zh ? "累计已退" : "Refunded"} ${formatUsd(entry.refundedCents)}` : ""}
              </p>
              <p className="refund-body">{entry.body}</p>
            </li>
          ))}
        </ol>
      </section>
      {mine && <RefundForm key={refund.latest.version} refund={refund} username={refund.author} />}
    </div>
  );
}

export function RefundForm({ refund, username }: { refund?: RefundCase; username: string | null }) {
  const { lang } = useLang();
  const zh = lang === "zh";
  const router = useRouter();
  const [status, setStatus] = useState<RefundStatus>(refund?.latest.status ?? "pending");
  const submissionId = useRef<string | undefined>(undefined);
  const [requestedUsd, setRequestedUsd] = useState("");
  const [existingError, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const hasAmount = refund ? refund.requestedCents !== null : requestedUsd.trim() !== "";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    try {
      if (!refund) submissionId.current ??= globalThis.crypto?.randomUUID?.();
      const response = await fetch("/api/refunds", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...fields, id: refund?.id, version: refund?.latest.version, submissionId: submissionId.current }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(zh ? result.error : response.status === 409 ? "Refresh to see the latest entry before updating." : "Could not save the report. Please review the form.");
        return;
      }
      if (!refund) router.push(`/refunds/${result.id}`);
      router.refresh();
    } catch {
      setError(zh ? "保存失败，请重试。" : "Could not save. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="refund-form-block">
      {refund
        ? <h2>{zh ? "追加进展" : "Add an update"}</h2>
        : <h1>{zh ? "登记退款经历" : "File a refund report"}</h1>}
      {username ? (
        <form className="refund-form" onSubmit={submit}>
          <p>{zh ? `公开显示为 ${username}。请勿在记录中填写邮箱、订单号或其他个人信息。` : `Published as ${username}. Leave out email addresses, order numbers and other personal information.`}</p>
          {!refund && (
            <div className="refund-fields">
              <label>{zh ? "问题类型" : "Issue"}
                <select name="kind">
                  {Object.entries(refundKinds).map(([key, labels]) => <option value={key} key={key}>{labels[lang]}</option>)}
                </select>
              </label>
              <label>{zh ? "发生日期" : "Issue date"}<input type="date" name="occurredOn" required /></label>
              <label>{zh ? "申请退款金额（USD，选填）" : "Requested refund (USD, optional)"}
                <input name="requestedUsd" inputMode="decimal" value={requestedUsd} onChange={(event) => setRequestedUsd(event.target.value)} />
              </label>
            </div>
          )}
          <div className="refund-fields">
            <label>{zh ? "退款状态" : "Refund status"}
              <select name="status" value={status} onChange={(event) => setStatus(event.target.value as RefundStatus)}>
                {Object.entries(refundStatuses).map(([key, labels]) => <option value={key} key={key}>{labels[lang]}</option>)}
              </select>
            </label>
            {status === "partial" && hasAmount && (
              <label>{zh ? "累计已退金额（USD）" : "Refunded to date (USD)"}
                <input name="refundedUsd" inputMode="decimal" required defaultValue={refund?.latest.refundedCents ? refund.latest.refundedCents / 100 : ""} />
              </label>
            )}
          </div>
          <label>{refund ? (zh ? "这次进展" : "What changed") : (zh ? "事情经过" : "What happened")}
            <textarea name="body" required minLength={2} maxLength={2000} rows={5} />
          </label>
          {existingError && <p role="alert" className="form-error">{existingError}</p>}
          <button type="submit" className="btn" disabled={busy}>{busy
            ? (zh ? "正在保存…" : "Saving…")
            : refund ? (zh ? "发布进展" : "Publish update") : (zh ? "公开登记" : "Publish report")}</button>
        </form>
      ) : (
        <>
          <p>{zh ? "登录后可以登记经历，并随时追加退款进展。" : "Log in to file a report and add refund updates later."}</p>
          <div className="campaign-actions">
            <Link className="btn" href="/login?next=refund">{zh ? "登录" : "Log in"}</Link>
            <Link href="/register?next=refund">{zh ? "注册" : "Sign up"}</Link>
          </div>
        </>
      )}
    </section>
  );
}

export function NewRefund({ username }: { username: string | null }) {
  const zh = useLang().lang === "zh";
  return <div className="refund-content"><Link href="/refunds" className="refund-back">{zh ? "← 退款台账" : "← Refund ledger"}</Link><RefundForm username={username} /></div>;
}
