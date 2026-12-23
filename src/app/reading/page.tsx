import { Editorial } from "@/components/Editorial";
import { JsonLd } from "@/components/JsonLd";
import { issues } from "@/lib/boycott";
import { SITE_ORIGIN, absoluteUrl, getRequestLang, pageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ issue?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const { issue } = await searchParams;
  const entry = issues.find((item) => item.id === issue);
  if (!entry) {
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

  const lang = await getRequestLang();
  const { title, brief: description } = entry[lang];
  const image = {
    url: `${SITE_ORIGIN}/api/issue-card/${entry.id}`,
    width: 1200,
    height: 600,
    alt: entry.en.title,
  };
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function ReadingPage({ searchParams }: Props) {
  const { issue } = await searchParams;
  const lang = await getRequestLang();
  const entry = issues.find((item) => item.id === issue);
  const headline = entry ? entry[lang].title : lang === "zh" ? "为什么抵制 Claude？" : "Why boycott Claude?";
  const description = entry
    ? entry[lang].brief
    : lang === "zh"
      ? "我们主张暂停续费。以下判断依据公开条款、公司复盘和法院文件。"
      : "We’re calling for a pause on renewals. The case below rests on published terms, company reviews and court records.";
  const pagePath = entry ? `/reading?issue=${entry.id}` : "/reading";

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
          mainEntityOfPage: absoluteUrl(pagePath, lang === "zh" ? "zh" : undefined),
          description,
        }}
      />
      <Editorial initialIssue={entry?.id} />
    </>
  );
}
