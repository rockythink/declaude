"use client";

import { homeCards, modulePath, type HomeCard } from "@/lib/share-catalog";
import { xIntent } from "@/lib/x-share";
import { useLang } from "./LangProvider";
import { useSiteUrl } from "@/lib/use-site-url";

type Props = { card: HomeCard } | { path: string; title: string };

export function ShareX(props: Props) {
  const { locale, lang, tr } = useLang();
  const origin = useSiteUrl() || "https://declaude.wtf";
  const label = tr(lang === "zh" ? "分享到 X" : "Share on X");
  const title = "card" in props ? tr(homeCards[props.card][lang === "zh" ? 1 : 2]) : props.title;
  const url = new URL("card" in props ? modulePath(props.card, locale) : props.path, origin);
  url.searchParams.set("lang", locale);
  return <a className="module-share" target="_blank" rel="noopener noreferrer"
    href={xIntent(title, url.href)} aria-label={`${label} · ${title}`} title={label}>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d="M18.9 2H22l-7.8 8.9L23.4 22h-7.2l-5.6-7.2L4.3 22H1.2l8-9.2L.5 2h7.4l5.1 6.6L18.9 2Zm-1.1 18h2L6.8 3.9H4.6Z"/>
    </svg>
    <span aria-hidden="true">↗</span>
  </a>;
}
