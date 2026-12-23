import type { Lang } from "./lang";

// Change both URLs together when replacing a poster so previews can be fetched afresh.
const cardVersion = "2";

export function shareUrl(origin: string, lang: Lang) {
  return `${origin}/?lang=${lang}&card=${cardVersion}`;
}

export function posterUrl(origin: URL, lang: Lang) {
  const path = lang === "zh" ? "/declaude-receipt.jpg" : "/declaude-receipt-en.jpg";
  return new URL(`${path}?v=${cardVersion}`, origin).href;
}
