"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { emptyXStats, type XStats } from "@/lib/x-stats-shared";
import { useLang } from "./LangProvider";

export function XStatsTeaser() {
  const { lang, locale, tr } = useLang();
  const zh = lang === "zh";
  const [stats, setStats] = useState<XStats | null>(null);
  const number = new Intl.NumberFormat(locale);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/x/stats", { cache: "no-store" });
        if (!res.ok) throw new Error();
        const data = (await res.json()) as XStats;
        if (!cancelled) setStats(data);
      } catch {
        if (!cancelled) setStats(emptyXStats(false));
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <aside className="x-stats-teaser">
      <div>
        <p>{tr(zh ? "#DeClaude 公开统计" : "#DeClaude public statistics")}</p>
        {!stats ? (
          <strong>{tr(zh ? "正在汇总公开收录…" : "Counting indexed posts…")}</strong>
        ) : stats.available ? (
          <strong>
            {number.format(stats.posts)} {tr(zh ? "帖" : "posts")}
            <span> · </span>
            {number.format(stats.accounts)} {tr(zh ? "个账号" : "accounts")}
          </strong>
        ) : (
          <strong>{tr(zh ? "统计暂时无法加载" : "Statistics unavailable")}</strong>
        )}
      </div>
      <Link href="/stats">{tr(zh ? "查看完整统计" : "View full statistics")} ↗</Link>
    </aside>
  );
}
