"use client";

import { useEffect, useState } from "react";
import { FEATURED_VIEWS } from "@/lib/constants";
import { t } from "@/lib/copy";
import { formatUsd } from "@/lib/format";
import type { Stats } from "@/lib/types";
import { WALL_REFRESH } from "@/lib/wall-events";
import { useLang } from "./LangProvider";

export function KpiStrip({ initial }: { initial: Stats }) {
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
        /* keep last strip */
      }
    }
    const timer = window.setInterval(refresh, 10000);
    window.addEventListener(WALL_REFRESH, refresh);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener(WALL_REFRESH, refresh);
    };
  }, []);

  const spark = stats.spark?.length ? stats.spark : [0, 0, 0, 0, 0, 0, 0];
  const max = Math.max(1, ...spark);
  const { lang } = useLang();
  const copy = t(lang);

  return (
    <section className="kpi-strip" aria-label={copy.kpiLost}>
      <article className="kpi kpi-main">
        <p>{copy.kpiLost}</p>
        <strong>{formatUsd(stats.lostCents)}</strong>
        <Sparkline values={spark} max={max} />
      </article>
      <article className="kpi">
        <p>{copy.kpiRate}</p>
        <strong className="kpi-red">0.00%</strong>
        <Gauge />
      </article>
      <article className="kpi">
        <p>{copy.kpiVictims}</p>
        <strong>{stats.victims}</strong>
        <span>
          {stats.posts} {copy.postsLabel} · {stats.users} {copy.peopleLabel}
        </span>
      </article>
      <article className="kpi">
        <p>{copy.kpiHeat}</p>
        <strong>{FEATURED_VIEWS}</strong>
        <span>{copy.kpiViews}</span>
      </article>
      <small>{lang === "zh" ? "金额、人数、帖数和图表含开站展示基数。退款成功率为讽刺设定，非实测数据。" : "Amounts, people, posts and charts include launch presets. The refund rate is satirical."}</small>
    </section>
  );
}

function Sparkline({ values, max }: { values: number[]; max: number }) {
  const coords = values.map((value, index) => {
    const x = 4 + (index * 92) / Math.max(1, values.length - 1);
    const y = 28 - (value / max) * 22;
    return { x, y };
  });
  const line = coords.map((point) => `${point.x},${point.y}`).join(" ");
  const area = `4,30 ${line} 96,30`;
  return (
    <svg className="spark" viewBox="0 0 100 32" aria-hidden="true">
      <polygon points={area} fill="rgba(255, 244, 200, 0.28)" />
      <polyline
        points={line}
        fill="none"
        stroke="#fff4c8"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {coords.map((point, index) => (
        <circle key={index} cx={point.x} cy={point.y} r="1.7" fill="#fff8ee" />
      ))}
    </svg>
  );
}

function Gauge() {
  return (
    <svg className="gauge" viewBox="0 0 120 68" aria-hidden="true">
      <path d="M12 60 A48 48 0 0 1 108 60" fill="none" stroke="#ffe7c2" strokeWidth="10" />
      <path d="M12 60 A48 48 0 0 1 18 46" fill="none" stroke="#ff6b5e" strokeWidth="10" />
      <circle cx="60" cy="60" r="4" fill="#ff6b5e" />
      <line x1="60" y1="60" x2="20" y2="46" stroke="#ff6b5e" strokeWidth="3" />
    </svg>
  );
}
