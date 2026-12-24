"use client";

import { ShareX } from "@/components/ShareX";
import { useState } from "react";
import { downloadCanvas, drawShareCard } from "@/lib/share-card";

import { useLang } from "./LangProvider";

type Signal = { label: string; hit: boolean; weight: number };

type Result = {
  score: number;
  signals: Signal[];
};

const FONTS = ["PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", "Noto Sans CJK"];
const SIGNAL_EN: Record<string, string> = {
  中国时区: "China timezone",
  中文语言: "Chinese language",
  "UTC+8": "UTC+8",
  中文区域: "Chinese locale",
  中文字体: "Chinese fonts",
  设备信号: "Device signal",
};

export function RiskScanner() {
  const [result, setResult] = useState<Result | null>(null);
  const [scanning, setScanning] = useState(false);
  const { lang, copy, tr } = useLang();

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
      kicker: copy.scanPngKicker,
      title: copy.scanPngTitle,
      score: `${result.score}/100`,
      lines: result.signals.map((item) => {
        const label = lang === "en" ? SIGNAL_EN[item.label] ?? item.label : item.label;
        return `${item.hit ? copy.scanHit : copy.scanMiss} · ${label}`;
      }),
      footer: copy.shareFooter,
    });
    downloadCanvas(canvas, `boycott-risk-${result.score}.png`);
  }


  return (
    <section id="risk" className="scanner" aria-label={copy.scanAria}>
      <div className="scanner-head">
        <h2><svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true"><path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M1 12h22"/></svg>{tr(lang === "zh" ? "封号风险检测" : "Ban risk scanner")}</h2>
        <div className="scanner-note">
          <p>{copy.scanLocal}</p>

        </div>
      </div>
      {!result ? (
        <div className="scan-start">
          <svg viewBox="0 0 200 126" aria-hidden="true">
            <path d="M16 100a84 84 0 0 1 168 0" stroke="currentColor" strokeWidth="32" fill="none"/>
            {["#81d6b0","#ffd553","#ff6045"].map((color,i) => <path key={color} d="M16 100a84 84 0 0 1 168 0" stroke={color} strokeWidth="25" strokeDasharray="84 300" strokeDashoffset={-88*i-2} fill="none"/>)}
            <path d="M92 95 149 43 107 105Z" fill="currentColor"/><circle cx="100" cy="100" r="11" fill="white" stroke="currentColor" strokeWidth="5"/>
          </svg>
          <div>
            <p>{copy.scanTitle}</p>
            <small>{tr(lang === "zh" ? "根据浏览器信号打分，仅供娱乐。" : "A just-for-fun score from your browser.")}</small>
            <button type="button" className="btn" onClick={scan} disabled={scanning}>
          {scanning ? copy.scanBusy : copy.scanStart + " →"}
            </button>
          </div>
        </div>
      ) : (
        <div className="scanner-result">
          <div className="risk-gauge" aria-label={`${copy.scanScore} ${result.score}`}>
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
            <span>{copy.scanScore}</span>
          </div>
          <ul className="signal-pills">
            {result.signals.map((item) => (
              <li key={item.label} className={item.hit ? "hit" : ""}>
                {lang === "en" ? SIGNAL_EN[item.label] ?? item.label : item.label}
              </li>
            ))}
          </ul>
          <div className="composer-actions">
            <button type="button" className="btn" onClick={save}>
              {copy.scanSave}
            </button>
            <button type="button" className="btn ghost" onClick={scan}>
              {copy.scanAgain}
            </button>
          </div>
        </div>
      )}
      <ShareX card="risk" />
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
