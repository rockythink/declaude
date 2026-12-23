"use client";

import { useLang } from "./LangProvider";
import type { Lang } from "@/lib/lang";

const articles = [
  {
    title: "Machines of Loving Grace",
    byline: "Dario Amodei · 2024-10",
    type: { zh: "创始人长文", en: "Founder essay" },
    url: "https://www.darioamodei.com/essay/machines-of-loving-grace",
    note: {
      zh: "从科学、健康和经济等领域描绘强大 AI 的潜在收益。理解 Anthropic 对技术进步的想象，可以从这篇读起。",
      en: "Amodei sketches the potential benefits of powerful AI across science, health and the economy. Start here for his vision of technological progress.",
    },
  },
  {
    title: "The Adolescence of Technology",
    byline: "Dario Amodei · 2026-01",
    type: { zh: "创始人长文", en: "Founder essay" },
    url: "https://www.darioamodei.com/essay/the-adolescence-of-technology",
    note: {
      zh: "与上一篇对读。Amodei 在这篇集中讨论强大 AI 的风险，以及企业和公共机构该承担的责任。",
      en: "Read alongside his earlier essay. Amodei turns to the risks of powerful AI and the responsibilities of companies and public institutions.",
    },
  },
  {
    title: "Anthropic wins a major fair use victory for AI",
    byline: "Emma Roth / The Verge · 2025-06",
    type: { zh: "媒体报道", en: "Reporting" },
    url: "https://www.theverge.com/news/692015/anthropic-wins-a-major-fair-use-victory-for-ai-but-its-still-in-trouble-for-stealing-books",
    note: {
      zh: "报道 Bartz v. Anthropic 的阶段性裁决，梳理法官如何分别处理训练用途与取得书籍副本的问题。",
      en: "Reporting on the Bartz v. Anthropic ruling and how the judge treated model training and acquisition of book copies separately.",
    },
  },
  {
    title: "Anthropic’s Responsible Scaling Policy",
    byline: "Anthropic",
    type: { zh: "公司政策", en: "Company policy" },
    url: "https://www.anthropic.com/responsible-scaling-policy",
    note: {
      zh: "查看自愿安全框架的历次修订和风险报告。比较版本时，可以关注发布门槛、评估要求与例外何时发生变化。",
      en: "Review the versions of Anthropic’s voluntary safety framework and the accompanying risk reports. Look for changes to release thresholds, evaluations and exceptions.",
    },
  },
  {
    title: "Bartz v. Anthropic · Order on Fair Use",
    byline: "U.S. District Court · 2025-06",
    type: { zh: "法院文件", en: "Court document" },
    url: "https://www.documentcloud.org/documents/25982181-authors-v-anthropic-ruling/",
    note: {
      zh: "查阅裁决原文，区分法院已经裁定的事项和当时留下的争议。后续进度可查官方和解网站。",
      en: "Read the order to distinguish the issues the court decided from those that remained disputed at the time. The settlement site tracks later developments.",
    },
  },
] satisfies { title: string; byline: string; url: string; type: Record<Lang, string>; note: Record<Lang, string> }[];

const commentary = {
  zh: [
    "一家 AI 公司可以有理由对高风险用途设限。我们关注的是，限制落实到具体决定时，一般用户和研究者能否知道依据、理解适用范围，并在决定有误时提出异议。",
    "训练数据也有同样的问责问题。Bartz 案的法院文件区分了训练用途与取得书籍副本的行为。评价一家公司如何对待创作者，应分别追问数据从哪来、后来怎么用、权利人能查到什么。",
    "我们用退款台账记录用户遇到的问题及后续结果，用评论与资料追踪更广泛的公司决策。个案能告诉我们哪里值得追问。判断这些问题有多普遍，还需要更完整的数据。",
  ],
  en: [
    "An AI company can have good reasons to restrict high-risk uses. We ask whether users and researchers can understand the basis and scope of a particular restriction and challenge a decision when it goes wrong.",
    "Training data raises similar accountability questions. The Bartz court order distinguished model training from the acquisition of book copies. To assess how a company treats creators, ask where the data came from, how it was used and what rights holders can learn about it.",
    "Our refund ledger follows individual user experiences and outcomes. Our analysis and reading list track the broader decisions. Individual reports point to questions worth asking. Estimating how common those problems are requires more complete data.",
  ],
};

export function Editorial() {
  const { lang } = useLang();
  const zh = lang === "zh";
  return (
    <section className="editorial-page">
      <header className="reading-heading">
        <h1>{zh ? "评论与资料" : "Analysis & sources"}</h1>
        <p>{zh ? "沿着公开材料，理解并评价 Anthropic 的决定。" : "Follow the public record to understand and assess Anthropic’s decisions."}</p>
      </header>
      <article className="editorial-opinion" id="accountability" tabIndex={-1} aria-labelledby="accountability-title">
        <p className="refund-kind">{zh ? "本站评论" : "DeClaude editorial"}</p>
        <h2 id="accountability-title">{zh ? "AI 公司的决定，应该经得起追问" : "AI companies should be able to answer for their decisions"}</h2>
        {commentary[lang].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <div className="editorial-references">
          <a href={articles[3].url}>{zh ? "负责任扩展政策" : "Responsible Scaling Policy"}</a>
          <a href={articles[4].url}>{zh ? "法院裁决" : "Court order"}</a>
          <a href="https://anthropiccopyrightsettlement.com/">{zh ? "和解案件进度" : "Settlement updates"}</a>
        </div>
      </article>
      <h2 id="sources" tabIndex={-1} className="reading-list-heading">{zh ? "推荐阅读与原始文件" : "Recommended reading and primary sources"}</h2>
      <ul className="editorial-list">
        {articles.map((article) => (
          <li key={article.url}>
            <span className="refund-kind">{article.type[lang]} · {article.byline}</span>
            <h3><a href={article.url}>{article.title} ↗</a></h3>
            <p>{article.note[lang]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
