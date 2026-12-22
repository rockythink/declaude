import { isCountryCode } from "./countries";

const TIMEZONE_COUNTRY: Record<string, string> = {
  "Asia/Shanghai": "CN",
  "Asia/Chongqing": "CN",
  "Asia/Harbin": "CN",
  "Asia/Urumqi": "CN",
  "Asia/Kashgar": "CN",
  "Asia/Hong_Kong": "HK",
  "Asia/Macau": "MO",
  "Asia/Taipei": "TW",
  "Asia/Singapore": "SG",
  "Asia/Tokyo": "JP",
  "Asia/Seoul": "KR",
  "Asia/Kolkata": "IN",
  "Asia/Calcutta": "IN",
  "Asia/Dubai": "AE",
  "Europe/London": "GB",
  "Europe/Berlin": "DE",
  "Europe/Paris": "FR",
  "Europe/Amsterdam": "NL",
  "Europe/Dublin": "IE",
  "Europe/Zurich": "CH",
  "Europe/Stockholm": "SE",
  "Europe/Madrid": "ES",
  "Europe/Rome": "IT",
  "America/New_York": "US",
  "America/Chicago": "US",
  "America/Denver": "US",
  "America/Los_Angeles": "US",
  "America/Phoenix": "US",
  "America/Anchorage": "US",
  "Pacific/Honolulu": "US",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "America/Edmonton": "CA",
  "America/Winnipeg": "CA",
  "America/Mexico_City": "MX",
  "America/Sao_Paulo": "BR",
  "Australia/Sydney": "AU",
  "Australia/Melbourne": "AU",
  "Australia/Brisbane": "AU",
  "Australia/Perth": "AU",
  "Pacific/Auckland": "NZ",
};

const PLATFORM_GEO_HEADERS = ["x-vercel-ip-country", "cf-ipcountry", "cloudfront-viewer-country"];

export function countryFromTimeZone(timeZone: string): string {
  if (TIMEZONE_COUNTRY[timeZone]) return TIMEZONE_COUNTRY[timeZone];
  if (timeZone.startsWith("America/")) return "US";
  if (timeZone.startsWith("Australia/")) return "AU";
  if (timeZone.startsWith("Europe/")) return "ZZ";
  if (timeZone.startsWith("Asia/")) return "ZZ";
  return "ZZ";
}

export function countryFromRequest(request: Request, timeZone: string): string {
  for (const header of PLATFORM_GEO_HEADERS) {
    const value = request.headers.get(header)?.trim().toUpperCase() ?? "";
    if (isCountryCode(value)) return value;
  }
  return countryFromTimeZone(timeZone);
}
