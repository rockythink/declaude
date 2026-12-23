"use client";

import Link from "next/link";
import { t } from "@/lib/copy";
import { GitHubLink } from "./GitHubLink";
import { useLang } from "./LangProvider";

export function SiteFooter() {
  const { lang } = useLang();
  const copy = t(lang);
  return (
    <footer className="site-footer">
      <img className="footer-brand" src="/declaude.svg" width="98" height="20" alt={copy.siteName} />
      <p>{copy.disclaimer}</p>
      <p className="footer-links">
        <Link href="/refunds">{lang === "zh" ? "退款台账" : "Refund ledger"}</Link>
        <Link href="/reading">{lang === "zh" ? "评论与资料" : "Analysis & sources"}</Link>
        <Link href="/rules">{copy.rules}</Link>
        <Link href="/archive">{lang === "zh" ? "旧帖存档" : "Past posts"}</Link>
        <GitHubLink label={copy.github} />
      </p>
    </footer>
  );
}
