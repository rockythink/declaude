import { JsonLd } from "@/components/JsonLd";
import { XStatsBoard } from "@/components/XStatsBoard";
import { getLocale } from "@/lib/locale-server";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { getXStats } from "@/lib/x-stats";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return pageMetadata({
    path: "/stats",
    title: { zh: "公开统计", en: "Public statistics" },
    description: {
      zh: "根据本站公开收录的 #DeClaude 𝕏 帖汇总帖数、账号、趋势、语言和议题。",
      en: "Public counts of indexed #DeClaude X posts, including accounts, momentum, languages and topics.",
    },
  });
}

export default async function StatsPage() {
  const { lang, locale, tr } = await getLocale();
  const stats = await getXStats();
  const title = tr(lang === "zh" ? "公开统计" : "Public statistics");
  const description = tr(lang === "zh"
    ? "根据本站公开收录的 #DeClaude 𝕏 帖汇总帖数、账号、趋势、语言和议题。"
    : "Public counts of indexed #DeClaude X posts, including accounts, momentum, languages and topics.");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: title,
          description,
          url: absoluteUrl("/stats", locale),
          inLanguage: locale,
          creator: { "@type": "Organization", name: "DeClaude" },
        }}
      />
      <XStatsBoard initial={stats} />
    </>
  );
}
