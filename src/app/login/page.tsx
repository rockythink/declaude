import { redirect } from "next/navigation";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/login",
    title: { zh: "前往 𝕏", en: "Continue on X" },
    description: {
      zh: "DeClaude 不再提供站内登录。请到 𝕏 参与讨论。",
      en: "DeClaude no longer offers on-site login. Continue the discussion on X.",
    },
    index: false,
    follow: false,
  });
}

export default function LegacyPage() {
  redirect("/#join");
}
