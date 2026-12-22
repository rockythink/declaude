"use client";

import { useEffect, useMemo, useState } from "react";
import { buildRoast, roastCount, type RoastLang } from "@/lib/roast";

function readBonks() {
  const value = Number(window.localStorage.getItem("bw_bonks") || "0");
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function readRisk() {
  const raw = window.localStorage.getItem("bw_risk");
  if (raw == null || raw === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) ? Math.max(0, Math.min(100, Math.round(value))) : null;
}

export function RoastAmmo() {
  const [lang, setLang] = useState<RoastLang>("zh");
  const [index, setIndex] = useState(0);
  const [usd, setUsd] = useState("");
  const [bonks, setBonks] = useState(0);
  const [risk, setRisk] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function refresh() {
      setBonks(readBonks());
      setRisk(readRisk());
    }
    refresh();
    window.addEventListener("focus", refresh);
    window.addEventListener("bw:risk", refresh);
    const timer = window.setInterval(refresh, 1500);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("bw:risk", refresh);
      window.clearInterval(timer);
    };
  }, []);

  const cleanUsd = usd.replace(/[^\d.]/g, "").slice(0, 8);
  const text = useMemo(
    () => buildRoast(lang, index, { bonks, risk, usd: cleanUsd }),
    [lang, index, bonks, risk, cleanUsd],
  );
  const tweet = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="roast-ammo" aria-label="一键生成 X 吐槽弹药">
      <div className="roast-head">
        <h2>一键生成 X 吐槽弹药</h2>
        <p>
          已带上你的敲击 {bonks} 次
          {risk == null ? " · 风险分还没测" : ` · 风险分 ${risk}/100`}
        </p>
      </div>
      <div className="ammo-tools">
        <div className="tag-row" role="group" aria-label="文案语言">
          <button type="button" className={lang === "zh" ? "chip on" : "chip"} onClick={() => setLang("zh")}>
            中文
          </button>
          <button type="button" className={lang === "en" ? "chip on" : "chip"} onClick={() => setLang("en")}>
            English
          </button>
        </div>
        <label>
          未退 $
          <input
            inputMode="decimal"
            value={usd}
            onChange={(event) => setUsd(event.target.value)}
            placeholder="250"
          />
        </label>
      </div>
      <blockquote>{text}</blockquote>
      <div className="composer-actions">
        <button
          type="button"
          className="btn"
          onClick={() => {
            setIndex((value) => (value + 1) % roastCount(lang));
            setCopied(false);
          }}
        >
          换一条更损的
        </button>
        <button type="button" className="btn ghost" onClick={() => void copy()}>
          {copied ? "已复制" : "复制文案"}
        </button>
        <a className="btn ghost" href={tweet} target="_blank" rel="noopener noreferrer">
          一键发到 X ↗
        </a>
      </div>
    </section>
  );
}
