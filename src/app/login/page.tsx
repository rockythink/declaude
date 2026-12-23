import { AuthForm } from "@/components/AuthForm";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/login",
    title: { zh: "登录", en: "Log in" },
    description: {
      zh: "登录 DeClaude 后可以继续发帖、接话和登记退款经历。",
      en: "Log in to DeClaude to post, reply and file a refund report.",
    },
    index: false,
    follow: false,
  });
}

export default async function LoginPage({ searchParams }: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  return <AuthForm mode="login" returnToRefund={(await searchParams).next === "refund"} />;
}
