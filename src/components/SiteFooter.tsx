"use client";

import Link from "next/link";
import { t } from "@/lib/copy";
import { GitHubLink } from "./GitHubLink";
import { useLang } from "./LangProvider";

export function SiteFooter() {
  const copy = t(useLang().lang);
  return (
    <footer className="site-footer">
      <p className="footer-brand">{copy.siteName}</p>
      <p>{copy.disclaimer}</p>
      <p className="footer-links">
        <Link href="/rules">{copy.rules}</Link>
        <GitHubLink label={copy.github} />
      </p>
    </footer>
  );
}
