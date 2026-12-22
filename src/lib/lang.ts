export type Lang = "zh" | "en";

export const LANG_KEY = "bw_lang";

export function isLang(value: string | null): value is Lang {
  return value === "zh" || value === "en";
}
