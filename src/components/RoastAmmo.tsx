"use client";

import { useEffect, useMemo, useState } from "react";
import { shareUrl } from "@/lib/social-preview";
import { useSiteUrl } from "@/lib/use-site-url";
import { t } from "@/lib/copy";
import { buildRoast, roastCount, type RoastLang } from "@/lib/roast";
import { useLang } from "./LangProvider";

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
  const siteUrl = useSiteUrl();
  const { lang: siteLang } = useLang();
  const copy = t(siteLang);
  const [lang, setLang] = useState<RoastLang>(siteLang);
  const [index, setIndex] = useState(0);
  const [usd, setUsd] = useState("");
  const [bonks, setBonks] = useState(0);
  const [risk, setRisk] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLang(siteLang);
  }, [siteLang]);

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
    () => buildRoast(lang, index, { bonks, risk, usd: cleanUsd }, shareUrl(siteUrl, lang)),
    [lang, index, bonks, risk, cleanUsd, siteUrl],
  );
  const tweet = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`;

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="ammo" tabIndex={-1} className="roast-ammo" aria-label={copy.ammoTitle}>
      <div className="roast-head">
        <h2>{copy.ammoTitle}</h2>
        <p>
          {copy.ammoBonks} {bonks} {copy.times}
          {risk == null ? ` · ${copy.ammoRiskNone}` : ` · ${copy.ammoRisk} ${risk}/100`}
        </p>
      </div>
      <div className="ammo-tools">
        <div className="tag-row" role="group" aria-label={copy.ammoLang}>
          <button type="button" className={lang === "zh" ? "chip on" : "chip"} onClick={() => setLang("zh")}>
            中文
          </button>
          <button type="button" className={lang === "en" ? "chip on" : "chip"} onClick={() => setLang("en")}>
            English
          </button>
        </div>
        <label>
          {copy.ammoUsd}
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
          {copy.ammoNext}
        </button>
        <button type="button" className="btn ghost" onClick={() => void copyText()}>
          {copied ? copy.ammoCopied : copy.ammoCopy}
        </button>
        <a className="btn ghost" href={tweet} target="_blank" rel="noopener noreferrer">
          {copy.ammoTweet}
        </a>
      </div>
    </section>
  );
}
