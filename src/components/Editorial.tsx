"use client";

import { useEffect } from "react";
import { issues, coverageUrl, rulingUrl } from "@/lib/boycott";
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
    title: "Anthropic wins a major fair use victory for AI — but it’s still in trouble for stealing books",
    byline: "Emma Roth / The Verge · 2025-06",
    type: { zh: "媒体报道", en: "Reporting" },
    url: coverageUrl,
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
    url: rulingUrl,
    note: {
      zh: "查阅裁决原文，区分法院已经裁定的事项和当时留下的争议。后续进度可查官方和解网站。",
      en: "Read the order to distinguish the issues the court decided from those that remained disputed at the time. The settlement site tracks later developments.",
    },
  },
] satisfies { title: string; byline: string; url: string; type: Record<Lang, string>; note: Record<Lang, string> }[];

export function Editorial({ initialIssue }: { initialIssue?: string }) {
  const { lang, locale, tr } = useLang();
  const zh = lang === "zh";

  useEffect(() => {
    function revealIssue() {
      const target = document.getElementById(location.hash.slice(1) || initialIssue || "");
      if (target instanceof HTMLDetailsElement && target.classList.contains("issue-record")) {
        target.open = true;
        target.scrollIntoView();
      }
    }
    revealIssue();
    window.addEventListener("hashchange", revealIssue);
    return () => window.removeEventListener("hashchange", revealIssue);
  }, [initialIssue]);

  return (
    <section className="editorial-page">
      <header className="reading-heading" id="accountability">
        <h1>{tr(zh ? "为什么抵制 Claude？" : "Why boycott Claude?")}</h1>
        <p>{tr(zh ? "DeClaude 编辑部 · 2026 年 12 月 23 日核对" : "DeClaude editorial · Sources checked December 23, 2026")}</p>
        {locale !== lang && !zh && <p className="translation-note">
          {tr("Machine translation")} · <a href={initialIssue ? `/reading?issue=${initialIssue}&lang=en#${initialIssue}` : "/reading?lang=en"}>{tr("Original English")}</a>
        </p>}
      </header>
      <article className="editorial-opinion">
        <h2>{tr(zh ? "下一笔钱，我们先不付了。" : "You’re not getting our next payment.")}</h2>
        <p>{tr(zh
          ? "付费用户承担误判和产品变更的成本，创作者也承担作品被收集的后果。我们主张用停止续费表达反对。评判 Anthropic 是否值得重新付费，要看受影响的人能不能查清发生了什么、对决定提出异议，并在出错时得到补救。"
          : "Subscribers bear the cost of mistakes and product changes. Creators live with the consequences of how their work is collected. We’re asking subscribers to withhold renewal until the people affected can trace decisions, challenge them and get mistakes corrected.")}</p>
        <p>{tr(zh
          ? "“十问 Anthropic”整理了我们暂停续费的理由。首页的 250 美元情节是讽刺。台账由用户自报，无法用来估算所有用户的退款成功率。以下判断依据公开条款、公司复盘和法院文件。"
          : "“Ten Questions for Anthropic” sets out our reasons for pausing renewals. The $250 scene is satire. Voluntary reports in our ledger cannot establish an overall refund rate. The case below rests on published terms, company reviews and court records.")}</p>
      </article>
      <div className="issue-records">
        {issues.map((issue) => {
          const item = issue[lang];
          return (
            <details key={issue.id} id={issue.id} className="issue-record">
              <summary><strong>{tr(item.title)}</strong><span>{tr(item.brief)}</span></summary>
              <h3>{tr(zh ? "公开记录" : "Public record")}</h3>
              <p>{tr(item.record)}</p>
              <h3>{tr(zh ? "回应与后续" : "Response and context")}</h3>
              <p>{tr(item.context)}</p>
              <div className="editorial-references">
                {issue.sources.map((source) => <a key={source.url} href={source.url}>{tr(source[lang])} ↗</a>)}
              </div>
              <h3>{tr(zh ? "本站评论" : "Our view")}</h3>
              <p>{tr(item.view)}</p>
              {locale !== lang && !zh && <p className="translation-note">{tr("Machine translation")} · <a href={`/reading?issue=${issue.id}&lang=en#${issue.id}`}>{tr("Original English")}</a></p>}
              <a href={`/#join-${issue.id}`}>{tr(zh ? "用这条写抵制宣言" : "Write a protest about this")} ↗</a>
            </details>
          );
        })}
      </div>
      <p className="editorial-close">{tr(zh
        ? "什么会让我们重新考虑？能复核的退款决定、可追溯的产品设置、创作者可查询的作品来源，以及可以单独选择的训练数据留存期。我们也欢迎把成功退款和申诉改判发到 𝕏 并带上 #DeClaude。"
        : "What would change our minds? Reviewable refund decisions, traceable product settings, a way for authors to check sources, and separate retention choices. Successful refunds and overturned decisions are welcome on #DeClaude too.")}{" "}
        <a href="/#join">{tr(zh ? "在 𝕏 发声" : "Post on X")} ↗</a>
      </p>
      <h2 id="sources" tabIndex={-1} className="reading-list-heading">{tr(zh ? "推荐阅读与原始文件" : "Recommended reading and primary sources")}</h2>
      <ul className="editorial-list">
        {articles.map((article) => (
          <li key={article.url}>
            <span className="refund-kind">{tr(article.type[lang])} · {article.byline}</span>
            <h3><a href={article.url}>{article.title} ↗</a></h3>
            <details>
              <summary>{tr(zh ? "阅读导引" : "Reading notes")}</summary>
              <p>{tr(article.note[lang])}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
