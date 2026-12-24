import { getLocale } from "@/lib/locale-server";
import { JsonLd } from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { RefundDetail } from "@/components/RefundViews";
import { refundKinds, refundStatuses } from "@/lib/refund-ledger";
import { getRefund } from "@/lib/refunds";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const record = await getRefund(id, null);
  if (!record) {
    return pageMetadata({
      path: `/refunds/${id}`,
      title: { zh: "退款记录", en: "Refund report" },
      description: {
        zh: "这条退款记录不存在或已不可用。",
        en: "This refund report does not exist or is no longer available.",
      },
      index: false,
      follow: true,
    });
  }
  const { lang, tr } = await getLocale();
  const kind = tr(refundKinds[record.refund.kind][lang]);
  const excerpt = record.refund.latest.body.replace(/\s+/g, " ").slice(0, 140);
  return pageMetadata({
    path: `/refunds/${id}`,
    title: { zh: `${kind} · 退款记录`, en: `${kind} · Refund report` },
    description: {
      zh: `${record.refund.author} 登记的退款经历：${excerpt}`,
      en: `Refund report filed by ${record.refund.author}: ${excerpt}`,
    },
    type: "article",
    poster: `refund-${id}`,
  });
}

export default async function RefundDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { lang, locale, tr } = await getLocale();
  const record = await getRefund(id, null);
  if (!record) notFound();
  const { refund, entries } = record;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: tr(refundKinds[refund.kind][lang]),
          dateModified: refund.updatedAt,
          inLanguage: locale,
          author: { "@type": "Person", name: refund.author },
          description: refund.latest.body,
          mainEntityOfPage: absoluteUrl(`/refunds/${refund.id}`, locale),
          about: tr(refundStatuses[refund.latest.status][lang]),
          articleBody: entries.map((entry) => entry.body).join("\n\n"),
        }}
      />
      <RefundDetail {...record} />
    </>
  );
}
