export const X_TOPICS = ["refund", "ban", "privacy", "other"] as const;
export type XTopic = (typeof X_TOPICS)[number];

export const STATS_TREND_DAYS = 90;
export const STATS_PUBLIC_WINDOW_HOURS = 24;

const SPECIAL_LANGS = new Set(["und", "zxx", "qme", "qam", "qct", "qht", "qst", "art"]);

export type XStatsDay = {
  date: string;
  count: number;
  cumulative: number;
};

export type XStatsSlice = {
  key: string;
  count: number;
};

export type XStats = {
  available: boolean;
  posts: number;
  accounts: number;
  last24h: number;
  last7d: number;
  peakDay: { date: string; count: number } | null;
  firstPostedAt: string | null;
  lastPostedAt: string | null;
  daily: XStatsDay[];
  trend: XStatsDay[];
  languages: XStatsSlice[];
  topics: XStatsSlice[];
  generatedAt: string;
};

export function emptyXStats(available = false): XStats {
  return {
    available,
    posts: 0,
    accounts: 0,
    last24h: 0,
    last7d: 0,
    peakDay: null,
    firstPostedAt: null,
    lastPostedAt: null,
    daily: [],
    trend: [],
    languages: [],
    topics: X_TOPICS.map((key) => ({ key, count: 0 })),
    generatedAt: new Date().toISOString(),
  };
}

export function isSpecialLang(code: string): boolean {
  const lang = code.trim().toLowerCase();
  return !lang || SPECIAL_LANGS.has(lang) || lang.startsWith("q");
}

export function languageGroupKey(code: string): string {
  const lang = code.trim().toLowerCase();
  if (isSpecialLang(lang)) return "und";
  if (lang === "in") return "id";
  if (lang === "iw") return "he";
  if (lang === "zh-cn" || lang === "zh-hans" || lang === "zh-sg") return "zh";
  if (lang === "zh-tw" || lang === "zh-hk" || lang === "zh-hant" || lang === "zh-mo") return "zh-Hant";
  return lang.split("-")[0] || "und";
}

export function languageLabel(code: string, locale: string, unspecified: string): string {
  if (code === "und" || isSpecialLang(code)) return unspecified;
  try {
    const label = new Intl.DisplayNames([locale], { type: "language" }).of(code);
    if (label && label.toLowerCase() !== code.toLowerCase()) return label;
  } catch {
    /* fall through to the stored code */
  }
  return code;
}

export function fillDailySeries(
  rows: { date: string; count: number }[],
  from?: string | null,
  to?: string | null,
): XStatsDay[] {
  if (!rows.length && !from) return [];
  const start = from ?? rows[0]?.date;
  const end = to ?? rows[rows.length - 1]?.date;
  if (!start || !end) return [];
  const counts = new Map(rows.map((row) => [row.date, row.count]));
  const days: XStatsDay[] = [];
  let cumulative = 0;
  for (let cursor = start; cursor <= end; cursor = nextUtcDate(cursor)) {
    const count = counts.get(cursor) ?? 0;
    cumulative += count;
    days.push({ date: cursor, count, cumulative });
  }
  return days;
}

export function recentTrend(daily: XStatsDay[], days = STATS_TREND_DAYS): XStatsDay[] {
  if (daily.length <= days) return daily;
  return daily.slice(-days);
}

function nextUtcDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}
