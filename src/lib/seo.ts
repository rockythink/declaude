import { getLocale } from "./locale-server";
import type { Metadata } from "next";
import { SITE_NAME } from "./constants";
import type { Lang, Locale } from "./lang";
import { posterUrl } from "./social-preview";

export const SITE_ORIGIN = (process.env.SITE_URL?.trim() || "https://declaude.wtf").replace(/\/$/, "");

export const HOME_TITLE = {
  zh: "十问 Anthropic · DeClaude",
  en: "Ten Questions for Anthropic · DeClaude",
} as const;

export const HOME_DESCRIPTION = {
  zh: "独立记录 Claude 用户的退款经历与公开讨论，并整理 Anthropic 相关政策、报道和本站评论。个案未经独立核实。",
  en: "Independent notes on Claude users’ refund reports and public discussion, plus Anthropic policy, reporting and our commentary. Individual accounts are not independently verified.",
} as const;

type Localized = { zh: string; en: string };

export function absoluteUrl(path: string, lang?: Locale) {
  const url = new URL(path, `${SITE_ORIGIN}/`);
  if (lang && lang !== "en") url.searchParams.set("lang", lang);
  return url.toString();
}

export function shareImage(lang: Lang) {
  const origin = new URL(SITE_ORIGIN);
  return {
    url: posterUrl(origin, lang),
    width: 1200,
    height: 630,
    alt: lang === "zh" ? "DeClaude · 盖着 DENIED 印章的模拟小票" : "DeClaude · A mock receipt stamped DENIED",
    type: "image/jpeg" as const,
  };
}

export async function pageMetadata(input: {
  path: string;
  title: Localized | string;
  description: Localized;
  index?: boolean;
  follow?: boolean;
  type?: "website" | "article";
  absoluteTitle?: boolean;
  issue?: string;
  poster?: string;
}): Promise<Metadata> {
  const { lang, locale, tr } = await getLocale();
  const title = typeof input.title === "string" ? input.title : tr(input.title[lang]);
  const description = tr(input.description[lang]);
  const canonical = absoluteUrl(input.path, locale);
  const image = input.issue ? {
    url: absoluteUrl("/api/issue-card/" + input.issue + "?v=2"), width: 1200, height: 600,
    type: "image/png", alt: typeof input.title === "string" ? input.title : input.title.en,
  } : input.poster ? {
    url: absoluteUrl(`/api/share-card/${lang}-${input.poster}?v=1`), width: 1200, height: 600,
    type: "image/png" as const, alt: title,
  } : shareImage(lang);
  const index = input.index !== false;
  const follow = input.follow ?? index;
  const socialTitle = input.absoluteTitle || title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;

  return {
    title: input.absoluteTitle ? { absolute: title } : title,
    description,
    robots: { index, follow },
    alternates: input.path === "/" ? undefined : {
      canonical,
      languages: { en: absoluteUrl(input.path), zh: absoluteUrl(input.path, "zh"), "x-default": absoluteUrl(input.path) },
    },
    openGraph: {
      url: input.path === "/" ? undefined : canonical,
      title: socialTitle,
      description,
      siteName: SITE_NAME,
      type: input.type ?? "website",
      locale: locale.replace("-", "_"),
      alternateLocale: lang === "zh" ? ["en_US"] : ["zh_CN"],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
