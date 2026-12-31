import "server-only";

import { sql, sqlOne } from "./db";
import {
  STATS_PUBLIC_WINDOW_HOURS,
  X_TOPICS,
  emptyXStats,
  fillDailySeries,
  languageGroupKey,
  recentTrend,
  type XStats,
  type XStatsSlice,
} from "./x-stats-shared";

const publicIndex = `not hidden and checked_at > now() - interval '${STATS_PUBLIC_WINDOW_HOURS} hours'`;

type OverviewRow = {
  posts: number;
  accounts: number;
  last24h: number;
  last7d: number;
  first_posted: string | Date | null;
  last_posted: string | Date | null;
};

type DayRow = { day: string; count: number };
type LangRow = { lang: string; count: number };
type TopicRow = { topic: string; count: number };

export async function getXStats(): Promise<XStats> {
  try {
    const [overview, days, langs, topics] = await Promise.all([
      sqlOne<OverviewRow>(`select
        count(*)::int as posts,
        count(distinct lower(handle))::int as accounts,
        count(*) filter (where posted_at >= now() - interval '24 hours')::int as last24h,
        count(*) filter (where posted_at >= now() - interval '7 days')::int as last7d,
        min(posted_at) as first_posted,
        max(posted_at) as last_posted
        from x_index where ${publicIndex}`),
      sql<DayRow>(`select to_char(posted_at at time zone 'UTC', 'YYYY-MM-DD') as day,
        count(*)::int as count
        from x_index where ${publicIndex}
        group by 1 order by 1`),
      sql<LangRow>(`select lang, count(*)::int as count
        from x_index where ${publicIndex}
        group by lang order by count desc, lang`),
      sql<TopicRow>(`select topic, count(*)::int as count
        from x_index where ${publicIndex}
        group by topic`),
    ]);

    const posts = Number(overview?.posts ?? 0);
    const daily = fillDailySeries(
      days.map((row) => ({ date: row.day, count: Number(row.count) })),
      days[0]?.day,
      days[days.length - 1]?.day,
    );
    const peak = daily.reduce<{ date: string; count: number } | null>((best, day) => {
      if (!best || day.count > best.count) return { date: day.date, count: day.count };
      return best;
    }, null);

    return {
      available: true,
      posts,
      accounts: Number(overview?.accounts ?? 0),
      last24h: Number(overview?.last24h ?? 0),
      last7d: Number(overview?.last7d ?? 0),
      peakDay: peak && peak.count > 0 ? peak : null,
      firstPostedAt: asIso(overview?.first_posted),
      lastPostedAt: asIso(overview?.last_posted),
      daily,
      trend: recentTrend(daily),
      languages: groupLanguages(langs),
      topics: fillTopics(topics),
      generatedAt: new Date().toISOString(),
    };
  } catch {
    return emptyXStats(false);
  }
}

function groupLanguages(rows: LangRow[]): XStatsSlice[] {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const key = languageGroupKey(row.lang ?? "");
    counts.set(key, (counts.get(key) ?? 0) + Number(row.count));
  }
  return [...counts.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
}

function fillTopics(rows: TopicRow[]): XStatsSlice[] {
  const counts = new Map(rows.map((row) => [row.topic, Number(row.count)]));
  const known = X_TOPICS.map((key) => ({ key, count: counts.get(key) ?? 0 }));
  const extra = [...counts.entries()]
    .filter(([key]) => !X_TOPICS.includes(key as (typeof X_TOPICS)[number]))
    .map(([key, count]) => ({ key, count }));
  return [...known, ...extra];
}

function asIso(value: string | Date | null | undefined): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}
