"use client";

import { useState } from "react";
import { downloadCanvas, drawShareCard } from "@/lib/share-card";
import { GitHubLink } from "./GitHubLink";

type Signal = { label: string; hit: boolean; weight: number };

type Result = {
  score: number;
  signals: Signal[];
};

const FONTS = ["PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", "Noto Sans CJK"];

export function RiskScanner() {
  const [result, setResult] = useState<Result | null>(null);
  const [scanning, setScanning] = useState(false);

  function scan() {
    setScanning(true);
    window.setTimeout(() => {
      const next = runScan();
      setResult(next);
      window.localStorage.setItem("bw_risk", String(next.score));
      window.dispatchEvent(new Event("bw:risk"));
      setScanning(false);
    }, 450);
  }

  function save() {
    if (!result) return;
    const canvas = drawShareCard({
      kicker: "抵制 Anthropic",
      title: "封号风险检测",
      score: `${result.score}/100`,
      lines: result.signals.map((item) => `${item.hit ? "命中" : "未中"} · ${item.label}`),
    });
    downloadCanvas(canvas, `boycott-risk-${result.score}.png`);
  }


  return (
    <section className="scanner" aria-label="封号风险检测">
      <div className="scanner-head">
        <h2>测测你会不会被 Claude 封号</h2>
        <div className="scanner-note">
          <p>本地检测 · 不上传</p>
          <GitHubLink label="开源代码 ↗" />
        </div>
      </div>
      {!result ? (
        <button type="button" className="btn" onClick={scan} disabled={scanning}>
          {scanning ? "检测中…" : "开始检测"}
        </button>
      ) : (
        <div className="scanner-result">
          <div className="risk-gauge" aria-label={`被封风险 ${result.score}`}>
            <svg viewBox="0 0 200 120">
              <path d="M24 104 A76 76 0 0 1 176 104" fill="none" stroke="#E8E4DC" strokeWidth="14" strokeLinecap="round" />
              <path
                d="M24 104 A76 76 0 0 1 176 104"
                fill="none"
                stroke={result.score >= 61 ? "#DC2626" : result.score >= 31 ? "#D97757" : "#191918"}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${Math.max(2, (result.score / 100) * 239)} 239`}
              />
              <line
                x1="100"
                y1="104"
                x2={100 + Math.cos(Math.PI * (1 - result.score / 100)) * 58}
                y2={104 - Math.sin(Math.PI * (1 - result.score / 100)) * 58}
                stroke="#191918"
                strokeWidth="3"
              />
              <circle cx="100" cy="104" r="5" fill="#191918" />
            </svg>
            <strong>{result.score}</strong>
            <span>被封风险 / 100</span>
          </div>
          <ul className="signal-pills">
            {result.signals.map((item) => (
              <li key={item.label} className={item.hit ? "hit" : ""}>
                {item.label}
              </li>
            ))}
          </ul>
          <div className="composer-actions">
            <button type="button" className="btn" onClick={save}>
              保存结果图片
            </button>
            <button type="button" className="btn ghost" onClick={scan}>
              再测一次
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function runScan(): Result {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  const languages = navigator.languages?.length ? [...navigator.languages] : [navigator.language];
  const locale = Intl.DateTimeFormat().resolvedOptions().locale || "";
  const offset = new Date().getTimezoneOffset();
  const ua = navigator.userAgent || "";
  const chinaZone = /Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Hong_Kong|Macau|Taipei)/.test(timeZone);
  const zhLang = languages.some((item) => /^zh\b/i.test(item));
  const zhLocale = /^zh\b/i.test(locale);
  const utc8 = offset === -480;
  const fonts = FONTS.filter((font) => hasFont(font));
  const device = /MicroMessenger|QQ\/|Quark|UCBrowser|Huawei|Harmony|Xiaomi|Miui|OPPO|vivo|HeyTap/i.test(ua);

  const signals: Signal[] = [
    { label: "中国时区", hit: chinaZone, weight: 30 },
    { label: "中文语言", hit: zhLang, weight: 25 },
    { label: "UTC+8", hit: utc8, weight: 15 },
    { label: "中文区域", hit: zhLocale, weight: 10 },
    { label: "中文字体", hit: fonts.length > 0, weight: 15 },
    { label: "设备信号", hit: device, weight: 5 },
  ];
  const score = Math.min(
    100,
    signals.reduce((sum, item) => sum + (item.hit ? item.weight : 0), 0),
  );
  return { score, signals };
}

function hasFont(name: string): boolean {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;
  const sample = "汉字测试mmmmlli";
  ctx.font = "72px monospace";
  const base = ctx.measureText(sample).width;
  ctx.font = `72px "${name}", monospace`;
  return ctx.measureText(sample).width !== base;
}
