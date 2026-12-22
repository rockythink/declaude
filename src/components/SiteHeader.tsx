"use client";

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
          <span className="stamp" aria-hidden="true">
            {copy.stamp}
          </span>
          <span>
            <strong>{copy.siteName}</strong>
            <em>{copy.tagline}</em>
          </span>
        </Link>
        <nav className="masthead-nav">
          <Link href="/rules">{copy.rules}</Link>
          <GitHubLink label={copy.github} />
          <button
            type="button"
            className="chip lang-switch"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            aria-label={lang === "zh" ? "Switch to English" : "切换到中文"}
          >
            中 / EN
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
              <Link href="/login">{copy.login}</Link>
              <Link href="/register" className="nav-cta">
                {copy.register}
              </Link>
            </>
          )}
        </nav>
      </div>
      <p className="disclaimer-bar">{copy.disclaimer}</p>
    </header>
  );
}
