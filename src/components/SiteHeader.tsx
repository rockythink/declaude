"use client";

import Link from "next/link";
import { DISCLAIMER, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { GitHubLink } from "./GitHubLink";

type Props = {
  username: string | null;
};

export function SiteHeader({ username }: Props) {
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
            抵制
          </span>
          <span>
            <strong>{SITE_NAME}</strong>
            <em>{SITE_TAGLINE}</em>
          </span>
        </Link>
        <nav className="masthead-nav">
          <Link href="/rules">墙规</Link>
          <GitHubLink />
          {username ? (
            <>
              <span className="who">已入座 · {username}</span>
              <button type="button" className="text-btn" onClick={logout}>
                离开安全区
              </button>
            </>
          ) : (
            <>
              <Link href="/login">回来继续喷</Link>
              <Link href="/register" className="nav-cta">
                免安全审查注册
              </Link>
            </>
          )}
        </nav>
      </div>
      <p className="disclaimer-bar">{DISCLAIMER}</p>
    </header>
  );
}
