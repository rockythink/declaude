"use client";

import Link from "next/link";
import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

export function SiteHeader() {
  const { lang, setLang } = useLang();
  const copy = t(lang);

  return (
    <header className="masthead">
      <div className="masthead-top">
        <a href="/#live" className="brand-lockup">
          <img src="/paint-mark.webp" width="36" height="36" alt="" />
          <img className="wordmark" src="/declaude.svg" width="147" height="30" alt={copy.siteName} />
        </a>
        <div className="masthead-nav">
          <button
            type="button"
            className="chip lang-switch"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            aria-label={lang === "zh" ? "Switch to English" : "切换到中文"}
          >
            {lang === "zh" ? "中 / EN" : "EN / 中"}
          </button>
          <Link href="/#join" className="nav-cta">{lang === "zh" ? "在 𝕏 发声" : "Post on 𝕏"}</Link>
        </div>
      </div>

    </header>
  );
}
