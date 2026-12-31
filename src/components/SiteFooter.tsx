"use client";

import Link from "next/link";
import { GitHubLink } from "./GitHubLink";
import { useLang } from "./LangProvider";

export function SiteFooter() {
  const { lang, locale, copy, tr } = useLang();
  return (
    <footer className="site-footer">
      <img className="footer-brand" src="/declaude.svg" width="98" height="20" alt={copy.siteName} />
      <p>{copy.disclaimer}{locale !== lang && lang === "en" && ` · ${tr("Machine translation")}`}</p>
      <p className="footer-links">
        <Link href="/stats">{tr(lang === "zh" ? "公开统计" : "Public statistics")}</Link>
        <Link href="/refunds">{tr(lang === "zh" ? "退款台账" : "Refund ledger")}</Link>
        <a href={`/hypocrisy?lang=${locale}`}>{tr(lang === "zh" ? "伪君子档案" : "The Hypocrisy Files")}</a>
        <Link href="/reading">{tr(lang === "zh" ? "评论与资料" : "Analysis & sources")}</Link>
        <Link href="/rules">{copy.rules}</Link>
        <Link href="/archive">{tr(lang === "zh" ? "旧帖存档" : "Past posts")}</Link>
        <GitHubLink label={copy.github} />
      </p>
    </footer>
  );
}
