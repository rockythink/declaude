import { NewRefund } from "@/components/RefundViews";
import { getCurrentUser } from "@/lib/auth";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/refunds/new",
    title: { zh: "登记退款经历", en: "File a refund report" },
    description: {
      zh: "登录后登记一笔 Claude 退款争议。请勿填写邮箱、订单号或其他个人信息。",
      en: "Sign in to file a Claude refund dispute. Leave out email addresses, order numbers and other personal information.",
    },
    index: false,
    follow: false,
  });
}

export default async function NewRefundPage() {
  const user = await getCurrentUser();
  return <NewRefund username={user?.username ?? null} />;
}
