// Source documents are authored in Chinese and English. A locale selects the
// appropriate source plus its optional, statically generated translation.
export type Lang = "zh" | "en";
export const languages = {
  en: "English", zh: "简体中文", "zh-Hant": "繁體中文",
  ja: "日本語", ko: "한국어", es: "Español", fr: "Français", de: "Deutsch",
  pt: "Português", it: "Italiano", nl: "Nederlands", pl: "Polski", ru: "Русский",
  tr: "Türkçe", ar: "العربية", hi: "हिन्दी", id: "Bahasa Indonesia",
  vi: "Tiếng Việt", th: "ไทย",
} as const;
export type Locale = keyof typeof languages;
// Representative flags accompany native language names, never used for negotiation.
export const localeFlags: Record<Locale, string> = {
  en: "us", zh: "cn", "zh-Hant": "tw", ja: "jp", ko: "kr", es: "es", fr: "fr",
  de: "de", pt: "pt", it: "it", nl: "nl", pl: "pl", ru: "ru", tr: "tr",
  ar: "sa", hi: "in", id: "id", vi: "vn", th: "th",
};
export type Messages = Record<string, string>;
export type Translate = (text: string) => string;

// The old bw_lang cookie was automatically written on every visit, so it
// cannot be treated as evidence of a manual choice.
export const LANG_KEY = "dc_language";

export function matchLocale(tag?: string | null): Locale | undefined {
  const parts = tag?.trim().toLowerCase().replaceAll("_", "-").split("-");
  if (!parts?.length) return;
  const language = parts[0] === "in" ? "id" : parts[0];
  if (language === "zh") {
    if (parts.includes("hans")) return "zh";
    return parts.some(s => ["hant", "hk", "tw", "mo"].includes(s)) ? "zh-Hant" : "zh";
  }
  if (Object.hasOwn(languages, language)) return language as Locale;
}

export function deviceLocale(header: string): Locale {
  const ranked = header.split(",").map(value => {
    const [tag, weight = "1"] = value.trim().split(/\s*;\s*q\s*=\s*/i);
    return { locale: matchLocale(tag), weight: Number(weight) };
  }).filter(({ locale, weight }) => locale && weight > 0 && weight <= 1);
  return ranked.sort((a, b) => b.weight - a.weight)[0]?.locale ?? "en";
}

export function sourceLang(locale: Locale): Lang {
  return locale === "zh" || locale === "zh-Hant" ? "zh" : "en";
}

export function translator(messages: Messages): Translate {
  return text => Object.hasOwn(messages, text) ? messages[text] : text;
}
