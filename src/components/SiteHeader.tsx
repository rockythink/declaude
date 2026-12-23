"use client";

import { languages, type Locale } from "@/lib/lang";
import { useLang } from "./LangProvider";

export function SiteHeader() {
  const { lang, locale, manual, setLang, copy, tr } = useLang();

  return (
    <header className="masthead">
      <div className="masthead-top">
        <a href="/#live" className="brand-lockup">
          <img src="/paint-mark.webp" width="36" height="36" alt="" />
          <img className="wordmark" src="/declaude.svg" width="147" height="30" alt={copy.siteName} />
        </a>
        <div className="masthead-nav">
          <label className="language-menu">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>
            </svg>
            <span>{languages[locale]}</span><span aria-hidden="true">⌄</span>
            <select aria-label={tr(lang === "zh" ? "语言" : "Language")} className="lang-switch"
              value={manual ? locale : "auto"} onChange={e => setLang(e.target.value as Locale | "auto")}>
              <option value="auto">{tr(lang === "zh" ? "跟随系统" : "Follow device language")} · {manual ? "Auto" : languages[locale]}</option>
              {Object.entries(languages).map(([code, label]) => <option key={code} lang={code} value={code}>{label}</option>)}
            </select>
          </label>
          <a href="/#join" className="nav-cta">{tr(lang === "zh" ? "在 𝕏 发声" : "Post on 𝕏")}</a>
        </div>
      </div>

    </header>
  );
}
