"use client";

import { useEffect, useRef, useState } from "react";
import { languages, localeFlags, type Locale } from "@/lib/lang";
import { useLang } from "./LangProvider";

export function SiteHeader() {
  const { lang, locale, manual, setLang, copy, tr } = useLang();

  const [ready, setReady] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    setReady(true);
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <header className="masthead">
      <div className="masthead-top">
        <a href="/#live" className="brand-lockup">
          <img src="/paint-mark.webp" width="36" height="36" alt="" />
          <img className="wordmark" src="/declaude.svg" width="147" height="30" alt={copy.siteName} />
        </a>
        <div className="masthead-nav">
          <details className="language-menu" ref={menu} inert={!ready}
            onBlur={e => {
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
            }}
            onKeyDown={e => {
              if (e.key === "Escape" && e.currentTarget.open) {
                e.currentTarget.open = false;
                e.currentTarget.querySelector("summary")?.focus();
              }
            }}>
            <summary aria-label={`${tr(lang === "zh" ? "语言" : "Language")} · ${languages[locale]}`}>
              <img src={`/flags/${localeFlags[locale]}.svg`} width="20" height="15" alt="" />
              <span>{languages[locale]}</span><span aria-hidden="true">⌄</span>
            </summary>
            <div className="language-options">
              <button type="button" aria-pressed={!manual} onClick={() => setLang("auto")}>
                <svg width="20" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>
                </svg>
                <bdi>{tr(lang === "zh" ? "跟随系统" : "Follow device language")}</bdi>
              </button>
              {(Object.keys(languages) as Locale[]).map(code => (
                <button key={code} type="button" lang={code} aria-pressed={manual && code === locale} onClick={() => setLang(code)}>
                  <img src={`/flags/${localeFlags[code]}.svg`} width="20" height="15" alt="" />
                  <bdi>{languages[code]}</bdi>
                </button>
              ))}
            </div>
          </details>
          <a href="/stats" className="nav-stats">{tr(lang === "zh" ? "统计" : "Stats")}</a>
          <a href="/#join" className="nav-cta">{tr(lang === "zh" ? "在 𝕏 发声" : "Post on 𝕏")}</a>
        </div>
      </div>

    </header>
  );
}
