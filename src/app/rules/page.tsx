import { getLocale } from "@/lib/locale-server";
import { JsonLd } from "@/components/JsonLd";
import { RulesView } from "@/components/RulesView";
import { t } from "@/lib/copy";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    poster: "rules",
    path: "/rules",
    title: { zh: "社区规则", en: "Community rules" },
    description: {
      zh: "DeClaude 墙规：欢迎批评与讨论，禁止人肉、威胁和垃圾广告。仿客服回复只是玩笑，不是官方通道。",
      en: "DeClaude community rules: criticism is welcome; doxxing, threats and spam are not. Parody support replies are jokes, not an official channel.",
    },
  });
}

export default async function RulesPage() {
  const { lang, locale, tr } = await getLocale();
  const copy = t(lang);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: tr(copy.rulesTitle),
          url: absoluteUrl("/rules", locale),
          inLanguage: locale,
          description: [copy.rule1, copy.rule2, copy.rule3, copy.rule4].map(tr).join(" "),
        }}
      />
      <RulesView />
    </>
  );
}
