import { pageTitle } from "@/lib/page-title";
import { NewRefund } from "@/components/RefundViews";
import { getCurrentUser } from "@/lib/auth";

export const generateMetadata = () => pageTitle("登记退款经历", "File a refund report");

export default async function NewRefundPage() {
  const user = await getCurrentUser();
  return <NewRefund username={user?.username ?? null} />;
}
