"use client";

import { ShareX } from "@/components/ShareX";
import { useEffect } from "react";
import { issues } from "@/lib/boycott";
import { useLang } from "./LangProvider";
import { articles } from "@/lib/reading-list";

export function Editorial({ initialIssue }: { initialIssue?: string }) {
  const { lang, locale, tr } = useLang();
  const zh = lang === "zh";

  useEffect(() => {
    function revealIssue() {
      const note = new URL(location.href).searchParams.get("note");
      const target = document.getElementById(location.hash.slice(1) || initialIssue || (note ? "note-" + note : ""));
      if (target?.id.startsWith("note-")) {
        const detail = target.querySelector("details");
        if (detail) detail.open = true;
        target.scrollIntoView();
      }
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
        <ShareX path="/reading" title={tr(zh ? "为什么抵制 Claude？" : "Why boycott Claude?")} />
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
              <ShareX path={`/reading?issue=${issue.id}#${issue.id}`} title={tr(item.title)} />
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
          <li key={article.url} id={`note-${article.id}`}>
            <span className="refund-kind">{tr(article.type[lang])} · {article.byline}</span>
            <h3><a href={article.url}>{article.title} ↗</a></h3>
            <ShareX path={`/reading?note=${article.id}#note-${article.id}`} title={zh ? article.titleZh : article.title} />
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
