import type { Lang } from "./lang";

// Change both URLs together when replacing a poster so previews can be fetched afresh.
const cardVersion = "3";

export function issuePath(id: string, lang: Lang) {
  return `/reading?issue=${id}&lang=${lang}#${id}`;
}

export function shareUrl(origin: string, lang: Lang) {
  return `${origin}/?lang=${lang}&card=${cardVersion}`;
}

export function posterUrl(origin: URL, lang: Lang) {
  const path = lang === "zh" ? "/og-zh.jpg" : "/og-en.jpg";
  return new URL(`${path}?v=${cardVersion}`, origin).href;
}
