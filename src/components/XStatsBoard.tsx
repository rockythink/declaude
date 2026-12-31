"use client";

import { useEffect, useMemo, useState } from "react";
import { ShareX } from "@/components/ShareX";
import {
  emptyXStats,
  languageLabel,
  type XStats,
  type XStatsDay,
  type XStatsSlice,
} from "@/lib/x-stats-shared";
import { useLang } from "./LangProvider";

const TOPIC_LABEL: Record<string, [string, string]> = {
  refund: ["退款", "Refunds"],
  ban: ["封号", "Bans"],
  privacy: ["隐私", "Privacy"],
  other: ["其他", "Other"],
};

export function XStatsBoard({ initial }: { initial: XStats }) {
  const [stats, setStats] = useState(initial);
  const { lang, locale, tr } = useLang();
  const zh = lang === "zh";
  const unspecified = tr(zh ? "未识别" : "Unspecified");

  useEffect(() => {
    let cancelled = false;
    async function refresh() {
      try {
        const res = await fetch("/api/x/stats", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as XStats;
        if (!cancelled) setStats(data);
      } catch {
        /* keep the last rendered figures */
      }
    }
    const timer = window.setInterval(refresh, 30000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  const number = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const dayLabel = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "UTC" }),
    [locale],
  );
  const stamp = useMemo(
    () => new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }),
    [locale],
  );

  if (!stats.available) {
    return (
      <section className="x-stats" aria-labelledby="x-stats-title">
        <header className="x-stats-hero">
          <p className="x-stats-kicker">#DeClaude</p>
          <h1 id="x-stats-title">{tr(zh ? "公开统计" : "Public statistics")}</h1>
          <p>{tr(zh ? "统计暂时无法加载。请稍后再试。" : "Statistics are temporarily unavailable. Try again later.")}</p>
        </header>
      </section>
    );
  }

  const trendMax = Math.max(1, ...stats.trend.map((day) => day.count));
  const growthMax = Math.max(1, ...stats.daily.map((day) => day.cumulative));
  const langMax = Math.max(1, ...stats.languages.map((item) => item.count));
  const topicMax = Math.max(1, ...stats.topics.map((item) => item.count));

  return (
    <section className="x-stats" aria-labelledby="x-stats-title">
      <header className="x-stats-hero">
        <div>
          <p className="x-stats-kicker">#DeClaude</p>
          <h1 id="x-stats-title">{tr(zh ? "公开统计" : "Public statistics")}</h1>
          <p>{tr(zh
            ? "根据本站已核验收录的 #DeClaude 公开帖汇总，便于截图和转发。"
            : "A shareable snapshot of publicly indexed #DeClaude posts on X.")}</p>
        </div>
        <ShareX path="/stats" title={tr(zh ? "#DeClaude 公开统计" : "#DeClaude public statistics")} />
      </header>

      {stats.posts === 0 ? (
        <p className="x-stats-empty">{tr(zh ? "还没有已收录的帖子。" : "No indexed posts yet.")}</p>
      ) : null}

      <div className="x-stats-kpis">
        <article>
          <p>{tr(zh ? "已收录帖子" : "Indexed posts")}</p>
          <strong>{number.format(stats.posts)}</strong>
        </article>
        <article>
          <p>{tr(zh ? "参与账号" : "Participating accounts")}</p>
          <strong>{number.format(stats.accounts)}</strong>
        </article>
        <article>
          <p>{tr(zh ? "近 24 小时" : "Last 24 hours")}</p>
          <strong>{number.format(stats.last24h)}</strong>
        </article>
        <article>
          <p>{tr(zh ? "近 7 天" : "Last 7 days")}</p>
          <strong>{number.format(stats.last7d)}</strong>
        </article>
        <article>
          <p>{tr(zh ? "高峰日" : "Peak day")}</p>
          <strong>{stats.peakDay ? number.format(stats.peakDay.count) : "—"}</strong>
          <span>{stats.peakDay ? dayLabel.format(new Date(`${stats.peakDay.date}T00:00:00.000Z`)) : tr(zh ? "暂无" : "None yet")}</span>
        </article>
      </div>

      <div className="x-stats-grid">
        <article className="x-stats-card">
          <h2>{tr(zh ? "每日新增" : "Daily new posts")}</h2>
          <p>{tr(zh ? "最近 90 天，按世界标准时间计日。" : "Last 90 days, counted in UTC.")}</p>
          <DailyBars days={stats.trend} max={trendMax} format={number} label={dayLabel} title={tr(zh ? "每日新增" : "Daily new posts")} empty={tr(zh ? "暂无趋势" : "No trend yet")} peakLabel={tr(zh ? "峰值" : "Peak")} />
        </article>
        <article className="x-stats-card">
          <h2>{tr(zh ? "累计增长" : "Cumulative growth")}</h2>
          <p>{tr(zh ? "从最早收录帖到最近一帖的累计曲线。" : "Running total from the earliest indexed post to the latest.")}</p>
          <GrowthLine days={stats.daily} max={growthMax} title={tr(zh ? "累计增长" : "Cumulative growth")} empty={tr(zh ? "暂无趋势" : "No trend yet")} />
        </article>
        <article className="x-stats-card">
          <h2>{tr(zh ? "语言分布" : "Language distribution")}</h2>
          <p>{tr(zh ? "按原帖语言归类。未识别和特殊代码合并显示。" : "Grouped by the original post language. Unknown and special codes are combined.")}</p>
          <BarList
            items={stats.languages}
            max={langMax}
            format={number}
            label={(key) => languageLabel(key, locale, unspecified)}
            empty={tr(zh ? "暂无语言数据" : "No language data yet")}
          />
        </article>
        <article className="x-stats-card">
          <h2>{tr(zh ? "议题分布" : "Topic breakdown")}</h2>
          <p>{tr(zh ? "沿用本站收录分类：退款、封号、隐私和其他。" : "Uses the site taxonomy: refunds, bans, privacy and other.")}</p>
          <BarList
            items={stats.topics}
            max={topicMax}
            format={number}
            label={(key) => tr(zh ? TOPIC_LABEL[key]?.[0] ?? key : TOPIC_LABEL[key]?.[1] ?? key)}
            empty={tr(zh ? "暂无议题数据" : "No topic data yet")}
          />
        </article>
      </div>

      <footer className="x-stats-note">
        <p>{tr(zh
          ? "数字仅统计本站公开收录的 #DeClaude 𝕏 帖，不含游乐场演示基数，也不代表 𝕏 上的全部讨论。"
          : "Counts reflect publicly indexed #DeClaude X posts. They exclude playground display presets and are not a complete census of X.")}</p>
        <p>
          {tr(zh ? "更新于" : "Updated at")} {stamp.format(new Date(stats.generatedAt))} UTC
          {stats.firstPostedAt && stats.lastPostedAt
            ? ` · ${dayLabel.format(new Date(stats.firstPostedAt))} – ${dayLabel.format(new Date(stats.lastPostedAt))}`
            : ""}
        </p>
      </footer>
    </section>
  );
}

function DailyBars({ days, max, format, label, title, empty, peakLabel }: {
  days: XStatsDay[];
  max: number;
  format: Intl.NumberFormat;
  label: Intl.DateTimeFormat;
  title: string;
  empty: string;
  peakLabel: string;
}) {
  if (!days.length) return <p className="x-stats-empty">{empty}</p>;
  const width = 640;
  const slot = (width - 16) / days.length;
  const barW = Math.max(3, Math.min(18, slot * 0.72));
  return (
    <div className="x-stats-chart">
      <svg viewBox={`0 0 ${width} 168`} role="img" aria-label={title}>
        {days.map((day, index) => {
          const height = Math.max(day.count ? 4 : 1, (day.count / max) * 112);
          const x = 8 + index * slot + (slot - barW) / 2;
          return (
            <g key={day.date}>
              <rect x={x} y={128 - height} width={barW} height={height} rx="1.5" fill={day.count ? "#da391f" : "#e4dfd4"} />
              {index === 0 || index === days.length - 1 || (days.length > 14 && index % 14 === 0) ? (
                <text x={x + barW / 2} y="148" textAnchor="middle" fontSize="11" fill="#5c584f">
                  {label.format(new Date(`${day.date}T00:00:00.000Z`))}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      <p className="x-stats-peak">{peakLabel} {format.format(max)}</p>
    </div>
  );
}

function GrowthLine({ days, max, title, empty }: { days: XStatsDay[]; max: number; title: string; empty: string }) {
  if (!days.length) return <p className="x-stats-empty">{empty}</p>;
  const coords = days.map((day, index) => {
    const x = 8 + (index * 304) / Math.max(1, days.length - 1);
    const y = 132 - (day.cumulative / max) * 112;
    return `${x},${y}`;
  });
  const line = coords.join(" ");
  return (
    <div className="x-stats-chart">
      <svg viewBox="0 0 320 160" role="img" aria-label={title}>
        <polygon points={`8,136 ${line} 312,136`} fill="rgba(218, 57, 31, 0.12)" />
        <polyline points={line} fill="none" stroke="#da391f" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function BarList({ items, max, format, label, empty }: {
  items: XStatsSlice[];
  max: number;
  format: Intl.NumberFormat;
  label: (key: string) => string;
  empty: string;
}) {
  if (!items.length || items.every((item) => item.count === 0)) {
    return <p className="x-stats-empty">{empty}</p>;
  }
  return (
    <ul className="x-stats-bars">
      {items.map((item) => (
        <li key={item.key}>
          <span>{label(item.key)}</span>
          <i style={{ width: `${(item.count / max) * 100}%` }} />
          <b>{format.format(item.count)}</b>
        </li>
      ))}
    </ul>
  );
}
