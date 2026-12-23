import { Editorial } from "@/components/Editorial";
import { JsonLd } from "@/components/JsonLd";
import { SITE_ORIGIN, absoluteUrl, getRequestLang, pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/reading",
    title: { zh: "评论与资料", en: "Analysis & sources" },
    description: {
      zh: "DeClaude 编辑部评论：退款、训练数据、地区限制与公开承诺。附政策、报道和法院文件导读。本站与 Anthropic 无关联。",
      en: "DeClaude editorial notes on refunds, training data, regional limits and public commitments, with guides to policies, reporting and court documents. Not affiliated with Anthropic.",
    },
    type: "article",
  });
}

export default async function ReadingPage() {
  const lang = await getRequestLang();
  const headline = lang === "zh" ? "为什么抵制 Claude？" : "Why boycott Claude?";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline,
          dateModified: "2026-12-23",
          inLanguage: lang,
          author: { "@type": "Organization", name: "DeClaude", url: SITE_ORIGIN },
          publisher: { "@type": "Organization", name: "DeClaude", url: SITE_ORIGIN },
          mainEntityOfPage: absoluteUrl("/reading", lang === "zh" ? "zh" : undefined),
          description: lang === "zh"
            ? "我们主张暂停续费。以下判断依据公开条款、公司复盘和法院文件。"
            : "We’re calling for a pause on renewals. The case below rests on published terms, company reviews and court records.",
        }}
      />
      <Editorial />
    </>
  );
}
