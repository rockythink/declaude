import { AuthForm } from "@/components/AuthForm";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/register",
    title: { zh: "注册", en: "Sign up" },
    description: {
      zh: "注册 DeClaude 账号后可以发帖、接话和登记退款经历。邮箱可选。",
      en: "Create a DeClaude account to post, reply and file a refund report. Email is optional.",
    },
    index: false,
    follow: false,
  });
}

export default async function RegisterPage({ searchParams }: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  return <AuthForm mode="register" returnToRefund={(await searchParams).next === "refund"} />;
}
