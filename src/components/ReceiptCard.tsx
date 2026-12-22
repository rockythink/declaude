import { formatUsd } from "@/lib/format";
import type { PostCard } from "@/lib/types";

export function ReceiptCard({ post }: { post: PostCard }) {
  const show = post.lostCents != null || post.unusedDays != null || post.tag === "封号不退钱";
  if (!show || post.pinned) return null;

  return (
    <aside className="receipt" aria-label="恶搞收据">
      <p className="receipt-kicker">非官方收据 · 仅供吐槽</p>
      <dl>
        <div>
          <dt>已收款</dt>
          <dd>{post.lostCents != null ? formatUsd(post.lostCents) : "金额未填"}</dd>
        </div>
        <div>
          <dt>未使用</dt>
          <dd>{post.unusedDays != null ? `${post.unusedDays} 天` : "天数未填"}</dd>
        </div>
        <div>
          <dt>账号</dt>
          <dd>已封号</dd>
        </div>
        <div>
          <dt>退款</dt>
          <dd>不退钱</dd>
        </div>
      </dl>
      <span className="receipt-stamp">已收款 · 已封号 · 不退钱</span>
    </aside>
  );
}
