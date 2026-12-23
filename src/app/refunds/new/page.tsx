import { redirect } from "next/navigation";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/refunds/new",
    title: { zh: "前往 𝕏", en: "Continue on X" },
    description: {
      zh: "退款台账现为只读存档。请到 𝕏 分享经历。",
      en: "The refund ledger is now a read-only archive. Share your experience on X.",
    },
    index: false,
    follow: false,
  });
}

export default function LegacyPage() {
  redirect("/#join");
}
