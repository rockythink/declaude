import { pageTitle } from "@/lib/page-title";
import { RefundList } from "@/components/RefundViews";
import { isRefundKind, isRefundStatus } from "@/lib/refund-ledger";
import { getRefundTotals, listRefunds, refundPageSize } from "@/lib/refunds";

export const generateMetadata = () => pageTitle("退款台账", "Refund ledger");

export default async function RefundsPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const page = Number(params.page);
  const filters = {
    kind: isRefundKind(params.kind) ? params.kind : null,
    status: isRefundStatus(params.status) ? params.status : null,
    page: Number.isSafeInteger(page) && page > 0 && page <= 1_000_000 ? page : 1,
  };
  const [rows, totals] = await Promise.all([listRefunds(filters), getRefundTotals()]);
  return <RefundList rows={rows.slice(0, refundPageSize)} totals={totals} filters={filters} hasMore={rows.length > refundPageSize} />;
}
