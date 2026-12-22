export const BONK_BASELINE = 100_000;

export type CountryMeta = {
  flag: string;
  name: string;
};

export const COUNTRIES: Record<string, CountryMeta> = {
  CN: { flag: "🇨🇳", name: "中国" },
  US: { flag: "🇺🇸", name: "美国" },
  SG: { flag: "🇸🇬", name: "新加坡" },
  JP: { flag: "🇯🇵", name: "日本" },
  GB: { flag: "🇬🇧", name: "英国" },
  CA: { flag: "🇨🇦", name: "加拿大" },
  DE: { flag: "🇩🇪", name: "德国" },
  AU: { flag: "🇦🇺", name: "澳大利亚" },
  KR: { flag: "🇰🇷", name: "韩国" },
  FR: { flag: "🇫🇷", name: "法国" },
  IN: { flag: "🇮🇳", name: "印度" },
  NL: { flag: "🇳🇱", name: "荷兰" },
  HK: { flag: "🇭🇰", name: "中国香港" },
  TW: { flag: "🇹🇼", name: "中国台湾" },
  BR: { flag: "🇧🇷", name: "巴西" },
  MO: { flag: "🇲🇴", name: "中国澳门" },
  NZ: { flag: "🇳🇿", name: "新西兰" },
  IE: { flag: "🇮🇪", name: "爱尔兰" },
  CH: { flag: "🇨🇭", name: "瑞士" },
  SE: { flag: "🇸🇪", name: "瑞典" },
  ES: { flag: "🇪🇸", name: "西班牙" },
  IT: { flag: "🇮🇹", name: "意大利" },
  MX: { flag: "🇲🇽", name: "墨西哥" },
  AE: { flag: "🇦🇪", name: "阿联酋" },
  ZZ: { flag: "🌐", name: "其他" },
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

export function countryLabel(code: string): string {
  const meta = COUNTRIES[code] ?? COUNTRIES.ZZ;
  return `${meta.flag} ${meta.name}`;
}

export function isCountryCode(value: unknown): value is string {
  return typeof value === "string" && /^[A-Z]{2}$/.test(value) && value !== "XX" && value !== "T1";
}
