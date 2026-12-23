import { JsonLd } from "@/components/JsonLd";
import { RulesView } from "@/components/RulesView";
import { t } from "@/lib/copy";
import { absoluteUrl, getRequestLang, pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/rules",
    title: { zh: "社区规则", en: "Community rules" },
    description: {
      zh: "DeClaude 墙规：欢迎批评与讨论，禁止人肉、威胁和垃圾广告。仿客服回复只是玩笑，不是官方通道。",
      en: "DeClaude community rules: criticism is welcome; doxxing, threats and spam are not. Parody support replies are jokes, not an official channel.",
    },
  });
}

export default async function RulesPage() {
  const lang = await getRequestLang();
  const copy = t(lang);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: copy.rulesTitle,
          url: absoluteUrl("/rules", lang === "zh" ? "zh" : undefined),
          inLanguage: lang,
          description: [copy.rule1, copy.rule2, copy.rule3, copy.rule4].join(" "),
        }}
      />
      <RulesView />
    </>
  );
}
