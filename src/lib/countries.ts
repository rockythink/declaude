export const BONK_BASELINE = 100_000;

export type CountryMeta = {
  flag: string;
  name: string;
  en: string;
};

export const COUNTRIES: Record<string, CountryMeta> = {
  CN: { flag: "🇨🇳", name: "中国", en: "China" },
  US: { flag: "🇺🇸", name: "美国", en: "United States" },
  SG: { flag: "🇸🇬", name: "新加坡", en: "Singapore" },
  JP: { flag: "🇯🇵", name: "日本", en: "Japan" },
  GB: { flag: "🇬🇧", name: "英国", en: "United Kingdom" },
  CA: { flag: "🇨🇦", name: "加拿大", en: "Canada" },
  DE: { flag: "🇩🇪", name: "德国", en: "Germany" },
  AU: { flag: "🇦🇺", name: "澳大利亚", en: "Australia" },
  KR: { flag: "🇰🇷", name: "韩国", en: "South Korea" },
  FR: { flag: "🇫🇷", name: "法国", en: "France" },
  IN: { flag: "🇮🇳", name: "印度", en: "India" },
  NL: { flag: "🇳🇱", name: "荷兰", en: "Netherlands" },
  HK: { flag: "🇭🇰", name: "中国香港", en: "Hong Kong" },
  TW: { flag: "🇹🇼", name: "中国台湾", en: "Taiwan" },
  BR: { flag: "🇧🇷", name: "巴西", en: "Brazil" },
  MO: { flag: "🇲🇴", name: "中国澳门", en: "Macau" },
  NZ: { flag: "🇳🇿", name: "新西兰", en: "New Zealand" },
  IE: { flag: "🇮🇪", name: "爱尔兰", en: "Ireland" },
  CH: { flag: "🇨🇭", name: "瑞士", en: "Switzerland" },
  SE: { flag: "🇸🇪", name: "瑞典", en: "Sweden" },
  ES: { flag: "🇪🇸", name: "西班牙", en: "Spain" },
  IT: { flag: "🇮🇹", name: "意大利", en: "Italy" },
  MX: { flag: "🇲🇽", name: "墨西哥", en: "Mexico" },
  AE: { flag: "🇦🇪", name: "阿联酋", en: "UAE" },
  ZZ: { flag: "🌐", name: "其他", en: "Other" },
};

export const COUNTRY_BASELINE: Record<string, number> = {
  CN: 28_600,
  US: 21_400,
  SG: 8_200,
  JP: 7_400,
  GB: 6_100,
  CA: 4_800,
  DE: 4_300,
  AU: 3_900,
  KR: 3_600,
  FR: 3_200,
  IN: 2_800,
  NL: 1_800,
  HK: 1_600,
  TW: 1_400,
  BR: 900,
};

export function countryLabel(code: string, lang: "zh" | "en" = "zh"): string {
  const meta = COUNTRIES[code] ?? COUNTRIES.ZZ;
  return `${meta.flag} ${lang === "en" ? meta.en : meta.name}`;
}

export function isCountryCode(value: unknown): value is string {
  return typeof value === "string" && /^[A-Z]{2}$/.test(value) && value !== "XX" && value !== "T1";
}
