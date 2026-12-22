"use client";

import { useEffect, useRef, useState } from "react";
import { countryFromTimeZone } from "@/lib/region";
import { countryLabel } from "@/lib/countries";
import { t } from "@/lib/copy";
import { HeroBlock } from "./HeroBlock";
import { RiskScanner } from "./RiskScanner";
import { useLang } from "./LangProvider";

type Board = {
  total: number;
  regions: { region: string; code: string; taps: number }[];
};

type Floater = { id: number; text: string; x: number };

const IDLE_SRC = "/mascot/dario-idle.webp";
const BONKED_SRC = "/mascot/dario-bonked.webp";

export function BonkHero({ initial }: { initial: Board }) {
  const [board, setBoard] = useState(initial);
  const [mine, setMine] = useState(0);
  const [bonked, setBonked] = useState(false);
  const [muted, setMuted] = useState(false);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const pending = useRef(0);
  const syncing = useRef(false);
  const mineRef = useRef(0);
  const timeZone = useRef("");
  const audio = useRef<AudioContext | null>(null);
  const nextId = useRef(1);
  const bonkTimer = useRef<number | null>(null);
  const { lang } = useLang();
  const copy = t(lang);

  useEffect(() => {
    for (const src of [IDLE_SRC, BONKED_SRC]) {
      const image = new Image();
      image.src = src;
    }
    const saved = Number(window.localStorage.getItem("bw_bonks") || "0");
    if (Number.isFinite(saved)) {
      mineRef.current = saved;
      setMine(saved);
    }
    timeZone.current = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const flush = window.setInterval(() => {
      void sync();
    }, 1000);
    const refresh = window.setInterval(() => {
      void pull();
    }, 4000);
    return () => {
      window.clearInterval(flush);
      window.clearInterval(refresh);
      void sync();
    };
  }, []);

  async function pull() {
    try {
      const res = await fetch("/api/bonk", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as Board;
      setBoard(data);
    } catch {
      /* keep last board */
    }
  }

  async function sync() {
    if (syncing.current) return;
    const count = Math.min(30, pending.current);
    if (count < 1) return;
    syncing.current = true;
    pending.current -= count;
    let sent = false;
    try {
      const res = await fetch("/api/bonk", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ count, timeZone: timeZone.current }),
      });
      if (!res.ok) {
        pending.current += count;
        return;
      }
      sent = true;
      const data = (await res.json()) as Board;
      setBoard(data);
    } catch {
      pending.current += count;
    } finally {
      syncing.current = false;
      if (sent && pending.current > 0) void sync();
    }
  }

  function bonk() {
    const nextMine = mineRef.current + 1;
    mineRef.current = nextMine;
    setMine(nextMine);
    window.localStorage.setItem("bw_bonks", String(nextMine));
    const code = countryFromTimeZone(timeZone.current);
    setBoard((current) => {
      const regions = current.regions.map((item) => ({ ...item }));
      const existing = regions.find((item) => item.code === code);
      if (existing) existing.taps += 1;
      else regions.push({ code, region: countryLabel(code), taps: 1 });
      regions.sort((a, b) => b.taps - a.taps || a.region.localeCompare(b.region, "zh"));
      return { total: current.total + 1, regions };
    });
    pending.current += 1;
    if (pending.current >= 30) void sync();
    setBonked(true);
    if (bonkTimer.current) window.clearTimeout(bonkTimer.current);
    bonkTimer.current = window.setTimeout(() => setBonked(false), 900);
    const floater = {
      id: nextId.current++,
      text: nextMine % 2 === 0 ? copy.gameRefundHit : "+1",
      x: 30 + Math.random() * 40,
    };
    setFloaters((current) => [...current.slice(-8), floater]);
    window.setTimeout(() => {
      setFloaters((current) => current.filter((item) => item.id !== floater.id));
    }, 700);
    if (!muted) {
      const ctx = audio.current ?? new AudioContext();
      audio.current = ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = 180;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.frequency.exponentialRampToValueAtTime(70, ctx.currentTime + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.stop(ctx.currentTime + 0.12);
    }
  }

  const [expanded, setExpanded] = useState(false);
  const zh = lang === "zh";
  const max = Math.max(1, ...board.regions.map((item) => item.taps), 1);

  return (
    <section className="bonk" aria-label={copy.globalTaps}>
      <div className="bonk-stage">
        <div className="cover-copy">
          <HeroBlock />
          <div className="tap-actions">
            <button className="smash" type="button" onClick={bonk}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 8 6-6 13 13-6 6zM12 14 2 24l3 2 10-10M3 5l-2-2M2 12H0M18 3l1-3"/>
              </svg>
              {zh ? "敲他一下" : "Bonk him"}
            </button>
            <button className="audio-switch" type="button" title={muted ? copy.soundOff : copy.soundOn} aria-label={copy.soundOn} aria-pressed={!muted} onClick={() => setMuted(!muted)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 9h4l5-5v16l-5-5H3z"/>
                <path d={muted ? "m16 9 6 6m0-6-6 6" : "M16 8q4 4 0 8M19 5q7 7 0 14"}/>
              </svg>
            </button>
          </div>
        </div>
        <div className="comic">
          <svg className="sparks" viewBox="0 0 520 420" aria-hidden="true" fill="#ffce35" stroke="#1b1916" strokeWidth="3" strokeLinejoin="round">
            <path d="M52 62 105 123 76 111 96 157 32 94 65 104Z"/>
            <path d="M440 212q2 36 32 39-30 3-32 39-4-36-33-39 29-3 33-39Z"/>
            <path fill="white" d="M70 299q2 23 23 26-21 3-23 26-3-23-23-26 20-3 23-26Z"/>
            <path strokeWidth="5" strokeLinecap="round" d="M103 46 121 78M145 39l-2 21M387 334l22 10M382 348l27 29"/>
          </svg>
        <button
          type="button"
          className={bonked ? "mascot bonked" : "mascot"}
          onClick={bonk}
          aria-label={bonked ? copy.bonkDone : copy.bonkIdle}
        >
          <span className="mascot-art">
            <img
              src={IDLE_SRC}
              alt=""
              width={512}
              height={512}
              draggable={false}
              className={bonked ? "is-off" : ""}
            />
            <img
              src={BONKED_SRC}
              alt=""
              width={512}
              height={512}
              draggable={false}
              className={bonked ? "" : "is-off"}
            />
            {bonked ? (
              <b className="bonk-stamp">{copy.bonkStamp}</b>
            ) : (
              <>
                <span className="speech-pill">{zh ? "为了安全，钱不退。" : "No refunds. For safety."}</span>

              </>
            )}
          </span>
        </button>
        {floaters.map((item) => (
          <b key={item.id} className="bonk-float" style={{ left: `${item.x}%` }}>
            {item.text}
          </b>
        ))}
        </div>
        <div className="bonk-counts">
          <div><span>{copy.globalTaps}</span><strong>{board.total.toLocaleString("en-US")}</strong></div>
          <div><span>{copy.myTaps}</span><strong>{mine.toLocaleString("en-US")}</strong></div>
        </div>
      </div>
      <aside className="bonk-board">
        <header>
          <h2>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#ffcf43" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 5H2q0 7 7 7M17 5h5q0 7-7 7M6 3h12q0 12-6 12T6 3ZM12 15v5M7 21h10"/>
            </svg>
            {zh ? "全球敲击榜" : "Global leaderboard"}
          </h2>
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? (zh ? "收起 ↑" : "Less ↑") : (zh ? "查看全部 ↗" : "View all ↗")}
          </button>
        </header>
        <ol className="ranking">
          {board.regions.slice(0, expanded ? undefined : 5).map((item, index) => (
            <li key={item.code}>
              <small>{index+1}</small>
              <span>{countryLabel(item.code, lang)}</span>
              <div><i style={{width: (item.taps / max) * 100 + "%"}} /></div>
              <b>{item.taps.toLocaleString("en-US")}</b>
            </li>
          ))}
        </ol>
        <small>{zh ? "全球敲击数及排行含开站展示基数" : "Global counts and ranks include launch presets."}</small>
      </aside>
      <RiskScanner />
    </section>
  );
}
