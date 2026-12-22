"use client";

import { SectionNav } from "./HomeTabs";
import Link from "next/link";
import { t } from "@/lib/copy";
import { GitHubLink } from "./GitHubLink";
import { useLang } from "./LangProvider";

type Props = {
  username: string | null;
};

export function SiteHeader({ username }: Props) {
  const { lang, setLang } = useLang();
  const copy = t(lang);

  async function logout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: "{}",
    });
    window.location.assign("/");
  }

  return (
    <header className="masthead">
      <div className="masthead-top">
        <Link href="/" className="brand-lockup">
          <svg viewBox="0 0 44 44" width="42" height="42" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="5">
              {[0,30,60,90,120,150].map(angle => <path key={angle} transform={`rotate(${angle} 22 22)`} d="M22 2v40"/>)}
            </g>
            <path stroke="var(--beige)" strokeWidth="9" d="M4 40 40 4"/>
            <path stroke="var(--ink)" strokeWidth="5" d="M4 40 40 4"/>
          </svg>
          {copy.siteName}
        </Link>
        <SectionNav />
        <nav className="masthead-nav">
          <GitHubLink label={copy.github} />
          <button
            type="button"
            className="chip lang-switch"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            aria-label={lang === "zh" ? "Switch to English" : "切换到中文"}
          >
            {lang === "zh" ? "中 / EN" : "EN / 中"}
          </button>
          {username ? (
            <>
              <span className="who">
                {copy.seated} · {username}
              </span>
              <button type="button" className="text-btn" onClick={logout}>
                {copy.logout}
              </button>
            </>
          ) : (
            <>
              <Link href="/login">{lang === "zh" ? "登录" : "Log in"}</Link>
              <Link href="/register" className="nav-cta">
                {lang === "zh" ? "注册" : "Sign up"}
              </Link>
            </>
          )}
        </nav>
      </div>

    </header>
  );
}
