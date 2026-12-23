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
        <a href="/#live" className="brand-lockup">
          <img src="/icon.svg" width="36" height="36" alt="" />
          {copy.siteName}
        </a>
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
