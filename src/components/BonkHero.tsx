"use client";

import { useEffect, useRef, useState } from "react";
import { countryFromTimeZone } from "@/lib/region";
import { countryLabel } from "@/lib/countries";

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
      text: nextMine % 2 === 0 ? "退钱!" : "+1",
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

  const max = Math.max(1, ...board.regions.map((item) => item.taps), 1);

  return (
    <section className="bonk" aria-label="全球敲击">
      <div className="bonk-stage">
        <p className="bonk-kicker">来，点它。大家都在点</p>
        <button
          type="button"
          className={bonked ? "mascot bonked" : "mascot"}
          onClick={bonk}
          aria-label={bonked ? "已封号，退钱" : "点一下达里奥卡通形象"}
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
              <b className="bonk-stamp">已封号</b>
            ) : (
              <>
                <span className="speech-pill">为了安全，钱不退 😏</span>
                <span className="mascot-zzz">Z Z Z</span>
              </>
            )}
          </span>
        </button>
        {floaters.map((item) => (
          <b key={item.id} className="bonk-float" style={{ left: `${item.x}%` }}>
            {item.text}
          </b>
        ))}
        <div className="bonk-counts">
          <div>
            <span>全球总敲击</span>
            <strong>{board.total.toLocaleString("en-US")}</strong>
          </div>
          <div>
            <span>你的敲击</span>
            <strong>{mine.toLocaleString("en-US")}</strong>
          </div>
          <button type="button" className="chip" onClick={() => setMuted((value) => !value)}>
            {muted ? "已静音" : "音效开"}
          </button>
        </div>
      </div>
      <aside className="bonk-board">
        <h2>国家/地区排行</h2>
        <ul className="bar-chart">
          {board.regions.map((item) => (
            <li key={item.code}>
              <span>{item.region}</span>
              <i style={{ width: `${(item.taps / max) * 100}%` }} />
              <b>{item.taps.toLocaleString("en-US")}</b>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
