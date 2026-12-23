"use client";

import { MemberPass } from "./MemberPass";
import Link from "next/link";
import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

type Props = {
  member: { username: string; joined: string } | null;
};

export function SiteHeader({ member }: Props) {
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
          {member ? (
            <>
              <MemberPass {...member} />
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
        </div>
      </div>

    </header>
  );
}
