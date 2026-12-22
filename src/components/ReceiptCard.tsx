"use client";

import { t } from "@/lib/copy";
import { formatUsd } from "@/lib/format";
import type { PostCard } from "@/lib/types";
import { useLang } from "./LangProvider";

export function ReceiptCard({ post }: { post: PostCard }) {
  const copy = t(useLang().lang);
  const show = post.lostCents != null || post.unusedDays != null || post.tag === "封号不退钱";
  if (!show || post.pinned) return null;

  return (
    <aside className="receipt" aria-label={copy.receiptAria}>
      <p className="receipt-kicker">{copy.receiptKicker}</p>
      <dl>
        <div>
          <dt>{copy.receiptPaid}</dt>
          <dd>{post.lostCents != null ? formatUsd(post.lostCents) : copy.receiptNoAmount}</dd>
        </div>
        <div>
          <dt>{copy.receiptUnused}</dt>
          <dd>{post.unusedDays != null ? `${post.unusedDays} ${copy.receiptDays}` : copy.receiptNoDays}</dd>
        </div>
        <div>
          <dt>{copy.receiptAccount}</dt>
          <dd>{copy.receiptBanned}</dd>
        </div>
        <div>
          <dt>{copy.receiptRefund}</dt>
          <dd>{copy.receiptNo}</dd>
        </div>
      </dl>
      <span className="receipt-stamp">{copy.receiptStamp}</span>
    </aside>
  );
}
