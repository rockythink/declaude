import { pageTitle } from "@/lib/page-title";
import { notFound } from "next/navigation";
import { RefundDetail } from "@/components/RefundViews";
import { getCurrentUser } from "@/lib/auth";
import { getRefund } from "@/lib/refunds";

export const generateMetadata = () => pageTitle("退款记录", "Refund report");

export default async function RefundDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const record = await getRefund(id, user?.id ?? null);
  if (!record) notFound();
  return <RefundDetail {...record} />;
}
