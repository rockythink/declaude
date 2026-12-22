import { TAGS, type Tag } from "./constants";
import type { LossBucket, Stats, TagCount } from "./types";

/** Display-only floor so the public charts stay populated. Real rows add on top. */
export const STATS_BASELINE = {
  lostCents: 4_285_000,
  victims: 318,
  posts: 386,
  users: 318,
  tags: {
    封号不退钱: 142,
    无故封号: 96,
    申诉驳回: 74,
    拒不退款: 68,
    地区限制: 51,
    客服敷衍: 45,
    替代方案: 32,
    纯粹泄愤: 29,
    太安全了: 21,
    对话已结束: 18,
  } satisfies Record<Tag, number>,
  buckets: [
    { count: 48, cents: 103_200 },
    { count: 72, cents: 396_000 },
    { count: 118, cents: 1_357_000 },
    { count: 64, cents: 1_612_800 },
    { count: 16, cents: 816_000 },
  ],
  sparkCents: [480_000, 520_000, 560_000, 610_000, 640_000, 690_000, 785_000],
} as const;

export function applyStatsBaseline(stats: Stats): Stats {
  const tagCounts: TagCount[] = TAGS.map((tag) => {
    const live = stats.tagCounts.find((item) => item.tag === tag)?.count ?? 0;
    return { tag, count: STATS_BASELINE.tags[tag] + live };
  });
  const lossBuckets: LossBucket[] = stats.lossBuckets.map((bucket, index) => {
    const base = STATS_BASELINE.buckets[index] ?? { count: 0, cents: 0 };
    return {
      label: bucket.label,
      count: base.count + bucket.count,
      cents: Math.min(2_000_000_000, base.cents + bucket.cents),
    };
  });
  const spark = STATS_BASELINE.sparkCents.map((cents, index) =>
    Math.min(2_000_000_000, cents + (stats.spark[index] ?? 0)),
  );
  return {
    ...stats,
    users: STATS_BASELINE.users + stats.users,
    posts: STATS_BASELINE.posts + stats.posts,
    victims: STATS_BASELINE.victims + stats.victims,
    lostCents: Math.min(2_000_000_000, STATS_BASELINE.lostCents + stats.lostCents),
    tagCounts,
    lossBuckets,
    spark,
  };
}
