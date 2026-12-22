"use client";

import { useEffect, useState } from "react";
import { formatUsd } from "@/lib/format";
import type { Stats } from "@/lib/types";
import { WALL_REFRESH } from "@/lib/wall-events";

export function Charts({ initial }: { initial: Stats }) {
  const [stats, setStats] = useState(initial);

  useEffect(() => {
    let cancelled = false;
    async function refresh() {
      try {
        const res = await fetch("/api/stats", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as Stats;
        if (!cancelled) setStats(data);
      } catch {
        /* keep last charts */
      }
    }
    const timer = window.setInterval(refresh, 12000);
    window.addEventListener(WALL_REFRESH, refresh);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener(WALL_REFRESH, refresh);
    };
  }, []);

  const tags = stats.tagCounts ?? [];
  const buckets = stats.lossBuckets ?? [];
  const tagMax = Math.max(1, ...tags.map((item) => item.count));
  const lossMax = Math.max(1, ...buckets.map((item) => item.cents));
  const lostPosts = buckets.reduce((sum, item) => sum + item.count, 0);
  const fills = ["#1b1612", "#8a3b12", "#c4160c", "#d97757", "#191918"];

  return (
    <section className="charts" aria-label="吐槽数据图">
      <article>
        <h2>标签分布</h2>
        <ul className="bar-chart">
          {tags.map((item) => (
            <li key={item.tag}>
              <span>{item.tag}</span>
              <i style={{ width: `${(item.count / tagMax) * 100}%` }} />
              <b>{item.count}</b>
            </li>
          ))}
        </ul>
      </article>
      <article>
        <h2>未退金额</h2>
        <p className="chart-total">{formatUsd(stats.lostCents)} · {lostPosts} 笔</p>
        <svg className="loss-chart" viewBox="0 0 320 160" role="img" aria-label="未退美元分布">
          {buckets.map((item, index) => {
            const height = Math.max(10, (item.cents / lossMax) * 96);
            const x = 18 + index * 60;
            return (
              <g key={item.label}>
                <rect x={x} y={118 - height} width="36" height={height} rx="3" fill={fills[index] ?? "#1b1612"} />
                <text x={x + 18} y="136" textAnchor="middle" fontSize="11" fill="#1b1612">
                  {item.label}
                </text>
                <text x={x + 18} y={112 - height} textAnchor="middle" fontSize="11" fill="#1b1612">
                  {item.count}
                </text>
              </g>
            );
          })}
        </svg>
      </article>
    </section>
  );
}
