import { getLocale } from "@/lib/locale-server";
import { JsonLd } from "@/components/JsonLd";
import { RefundList } from "@/components/RefundViews";
import { isRefundKind, isRefundStatus, refundKinds } from "@/lib/refund-ledger";
import { getRefundTotals, listRefunds, refundPageSize } from "@/lib/refunds";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const page = Number(params.page);
  const safePage = Number.isSafeInteger(page) && page > 1 && page <= 1_000_000 ? page : 1;
  const filtered = isRefundKind(params.kind) || isRefundStatus(params.status);
  const path = !filtered && safePage > 1 ? `/refunds?page=${safePage}` : "/refunds";
  return pageMetadata({
    poster: "refunds",
    path,
    title: { zh: "退款台账", en: "Refund ledger" },
    description: {
      zh: "查阅 Claude 账号停用、订阅与扣费争议的处理进展。记录由用户自报，个案未经独立核实。",
      en: "Follow refund disputes over Claude account suspensions, subscriptions and charges. Reports are self-filed and not independently verified.",
    },
    index: !filtered,
    follow: true,
  });
}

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
  const { lang, locale, tr } = await getLocale();
  const [rows, totals] = await Promise.all([listRefunds(filters), getRefundTotals()]);
  const visible = rows.slice(0, refundPageSize);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: lang === "zh" ? "退款台账" : "Refund ledger",
          url: absoluteUrl(filters.page > 1 && !filters.kind && !filters.status ? `/refunds?page=${filters.page}` : "/refunds", locale),
          inLanguage: locale,
          description: lang === "zh"
            ? "查阅 Claude 账号停用、订阅与扣费争议的处理进展。每条记录对应一笔由用户登记的退款争议。"
            : "Follow refund disputes over Claude account suspensions, subscriptions and charges. Each case is a report filed by a user.",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: visible.length,
            itemListElement: visible.map((refund, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/refunds/${refund.id}`),
              name: refundKinds[refund.kind][lang],
              description: refund.latest.body,
            })),
          },
        }}
      />
      <RefundList rows={visible} totals={totals} filters={filters} hasMore={rows.length > refundPageSize} />
    </>
  );
}
