"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { t } from "@/lib/copy";
import { downloadCanvas, drawShareCard } from "@/lib/share-card";
import { useLang } from "./LangProvider";

type TargetKind = "refund" | "safety" | "closed" | "bill" | "gold";

type Target = {
  id: number;
  kind: TargetKind;
  label: string;
  x: number;
  y: number;
  gold: boolean;
  born: number;
};

type Floater = {
  id: number;
  x: number;
  y: number;
  text: string;
};

type Burst = {
  id: number;
  x: number;
  y: number;
};

const KINDS: { kind: TargetKind; gold?: boolean }[] = [
  { kind: "refund" },
  { kind: "safety" },
  { kind: "closed" },
  { kind: "bill" },
  { kind: "gold", gold: true },
];

const LIFE_MS = 3400;
const GOLD_LIFE_MS = 4600;

export function VentGame({ loggedIn }: { loggedIn: boolean }) {
  const { lang } = useLang();
  const copy = t(lang);
  const [phase, setPhase] = useState<"idle" | "play" | "done">("idle");
  const [left, setLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [combo, setCombo] = useState(1);
  const [muted, setMuted] = useState(false);
  const [targets, setTargets] = useState<Target[]>([]);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [shake, setShake] = useState(false);
  const [share, setShare] = useState("");
  const audio = useRef<AudioContext | null>(null);
  const nextId = useRef(1);
  const comboTimer = useRef<number | null>(null);
  const comboRef = useRef(1);
  const hitsRef = useRef(0);
  const smashed = useRef(new Set<number>());
  const mutedRef = useRef(false);
  const arenaRef = useRef<HTMLDivElement>(null);
  mutedRef.current = muted;

  useEffect(() => {
    if (phase !== "play") return;
    const started = Date.now();
    const tick = window.setInterval(() => {
      const remain = Math.max(0, 30 - Math.floor((Date.now() - started) / 1000));
      setLeft(remain);
      if (remain === 0) {
        setPhase("done");
        setTargets([]);
      }
    }, 200);
    const spawn = window.setInterval(() => {
      const now = Date.now();
      setTargets((current) => topUp(current.filter((item) => now - item.born < lifeOf(item)), nextId));
    }, 280);
    return () => {
      window.clearInterval(tick);
      window.clearInterval(spawn);
    };
  }, [phase]);

  function beep(freq: number, duration: number) {
    if (mutedRef.current) return;
    const ctx = audio.current ?? new AudioContext();
    audio.current = ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    osc.type = "square";
    gain.gain.value = 0.04;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.stop(ctx.currentTime + duration);
  }

  function start() {
    smashed.current.clear();
    comboRef.current = 1;
    hitsRef.current = 0;
    setPhase("play");
    setLeft(30);
    setScore(0);
    setHits(0);
    setCombo(1);
    setShare("");
    setFloaters([]);
    setBursts([]);
    const first = makeTarget(nextId.current++);
    const second = makeTarget(nextId.current++, [first]);
    const third = makeTarget(nextId.current++, [first, second]);
    setTargets([first, second, third]);
    beep(420, 0.08);
  }

  function smash(target: Target, clientX: number, clientY: number) {
    if (phase !== "play" || smashed.current.has(target.id)) return;
    smashed.current.add(target.id);
    const rect = arenaRef.current?.getBoundingClientRect();
    const x = rect ? clientX - rect.left : target.x;
    const y = rect ? clientY - rect.top : target.y;
    const currentCombo = comboRef.current;
    const nextCombo = Math.min(8, currentCombo + 1);
    const gained = (target.gold ? 50 : 10) * currentCombo;
    comboRef.current = nextCombo;
    hitsRef.current += 1;
    setCombo(nextCombo);
    setScore((value) => value + gained);
    setHits(hitsRef.current);
    setTargets((current) => {
      const next = current.filter((item) => item.id !== target.id);
      return topUp(next, nextId);
    });
    const text = target.gold ? copy.gameRefundHit : currentCombo >= 3 ? copy.gameCrit : `+${gained}`;
    const floater = { id: nextId.current++, x, y, text };
    const burst = { id: nextId.current++, x, y };
    setFloaters((current) => [...current.slice(-6), floater]);
    setBursts((current) => [...current.slice(-6), burst]);
    window.setTimeout(() => {
      setFloaters((current) => current.filter((item) => item.id !== floater.id));
      setBursts((current) => current.filter((item) => item.id !== burst.id));
    }, 520);
    setShake(true);
    window.setTimeout(() => setShake(false), 120);
    beep(target.gold ? 760 : 280 + currentCombo * 40, 0.09);
    if (comboTimer.current) window.clearTimeout(comboTimer.current);
    comboTimer.current = window.setTimeout(() => {
      comboRef.current = 1;
      setCombo(1);
    }, 1100);
  }

  function onTargetDown(target: Target, event: PointerEvent<HTMLButtonElement>) {
    event.preventDefault();
    smash(target, event.clientX, event.clientY);
  }

  function onArenaDown(event: PointerEvent<HTMLDivElement>) {
    if (phase !== "play") return;
    if ((event.target as HTMLElement).closest(".target")) return;
    const arena = arenaRef.current;
    if (!arena) return;
    const buttons = [...arena.querySelectorAll<HTMLButtonElement>(".target")];
    const hit = buttons.find((button) => {
      const rect = button.getBoundingClientRect();
      const pad = 14;
      return (
        event.clientX >= rect.left - pad &&
        event.clientX <= rect.right + pad &&
        event.clientY >= rect.top - pad &&
        event.clientY <= rect.bottom + pad
      );
    });
    if (!hit) return;
    const id = Number(hit.dataset.id);
    const target = targets.find((item) => item.id === id);
    if (target) smash(target, event.clientX, event.clientY);
  }

  const recovered = Math.min(999, score);
  const title =
    score >= 320 ? copy.gameTitleGod : score >= 180 ? copy.gameTitlePro : score >= 80 ? copy.gameTitleMid : copy.gameTitleNew;
  const labels = {
    refund: copy.targetRefund,
    safety: copy.targetSafety,
    closed: copy.targetClosed,
    bill: copy.targetBill,
    gold: copy.targetGold,
  };

  function saveScore() {
    const canvas = drawShareCard({
      kicker: copy.scanPngKicker,
      title: title,
      score: `$${recovered}`,
      lines: [`${copy.gameRefund} $${recovered}`, `${copy.gameHits} ${hits} ${copy.times}`, copy.gameIdle],
      footer: copy.shareFooter,
    });
    downloadCanvas(canvas, "boycott-game-score.png");
  }

  async function postScore() {
    setShare(copy.gamePosting);
    const res = await fetch("/api/posts", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        body:
          lang === "zh"
            ? `泄愤小游戏战绩：虚拟追回 $${recovered}，暴击拒退官话 ${hits} 次。称号：${title}`
            : `Vent game score: virtual refund $${recovered}, ${hits} refusal stamps smashed. Title: ${title}`,
        tag: "纯粹泄愤",
      }),
    });
    const data = (await res.json()) as { error?: string };
    setShare(res.ok ? copy.gamePosted : (data.error ?? copy.gamePostFail));
  }

  return (
    <section id="game" tabIndex={-1} className="vent-game" aria-label={copy.gameAria}>
      <div className="game-head">
        <h2>{copy.gameTitle}</h2>
        <button type="button" className="chip" onClick={() => setMuted((value) => !value)}>
          {muted ? copy.soundOff : copy.soundOn}
        </button>
      </div>
      <div className="game-hud" aria-live="polite">
        <span>
          <small>{copy.gameTimer}</small>
          <b>{phase === "play" ? `${left}s` : "30s"}</b>
        </span>
        <span>
          <small>{copy.gameScore}</small>
          <b>{score}</b>
        </span>
        <span>
          <small>{copy.gameRefund}</small>
          <b>${recovered}</b>
        </span>
        <span className={combo > 1 ? "combo-badge on" : "combo-badge"}>
          <small>{copy.gameCombo}</small>
          <b>x{combo}</b>
        </span>
      </div>
      <div
        ref={arenaRef}
        className={`arena${phase === "play" ? " is-playing" : ""}${shake ? " shake" : ""}`}
        onPointerDown={onArenaDown}
      >
        {phase === "play"
          ? targets.map((target) => (
              <button
                key={target.id}
                type="button"
                data-id={target.id}
                className={target.gold ? "target gold" : "target"}
                style={{ left: `${target.x}%`, top: `${target.y}%` }}
                onPointerDown={(event) => onTargetDown(target, event)}
              >
                {labels[target.kind]}
              </button>
            ))
          : null}
        {phase === "play"
          ? bursts.map((item) => (
              <i key={item.id} className="stamp-burst" style={{ left: item.x, top: item.y }} />
            ))
          : null}
        {phase === "play"
          ? floaters.map((item) => (
              <span key={item.id} className="floater" style={{ left: item.x, top: item.y }}>
                {item.text}
              </span>
            ))
          : null}
        {phase === "idle" ? (
          <div className="game-panel">
            <p>{copy.gameIdle}</p>
            <span>{copy.gameHint}</span>
          </div>
        ) : null}
        {phase === "done" ? (
          <div className="game-panel">
            <p className="game-badge">{title}</p>
            <strong>
              {copy.gameRefund} ${recovered}
            </strong>
            <span>
              {copy.gameHits} {hits} {copy.times}
            </span>
          </div>
        ) : null}
      </div>
      {phase !== "play" ? (
        <div className="game-controls">
          <button type="button" className="btn" onClick={start}>
            {phase === "done" ? copy.gameAgain : copy.gameStart}
          </button>
          {phase === "done" ? (
            <>
              <button type="button" className="btn ghost" onClick={saveScore}>
                {copy.gameSave}
              </button>
              {loggedIn ? (
                <button type="button" className="btn ghost" onClick={() => void postScore()}>
                  {copy.gamePost}
                </button>
              ) : (
                <a className="btn ghost" href="/login">
                  {copy.gameLogin}
                </a>
              )}
            </>
          ) : null}
          {share ? <p>{share}</p> : null}
        </div>
      ) : null}
    </section>
  );
}

function lifeOf(target: Target) {
  return target.gold ? GOLD_LIFE_MS : LIFE_MS;
}

function topUp(current: Target[], nextId: { current: number }): Target[] {
  const next = current.slice(0, 4);
  while (next.length < 2) next.push(makeTarget(nextId.current++, next));
  if (next.length < 3) next.push(makeTarget(nextId.current++, next));
  else if (next.length < 4 && Math.random() < 0.35) next.push(makeTarget(nextId.current++, next));
  return next;
}

function makeTarget(id: number, existing: Target[] = []): Target {
  const rare = Math.random() < 0.16 && !existing.some((item) => item.gold);
  const pick = rare ? KINDS[4] : KINDS[Math.floor(Math.random() * 4)];
  let x = 28;
  let y = 42;
  for (let attempt = 0; attempt < 10; attempt++) {
    x = 16 + Math.random() * 60;
    y = 20 + Math.random() * 52;
    const clash = existing.some((item) => Math.abs(item.x - x) < 22 && Math.abs(item.y - y) < 18);
    if (!clash) break;
  }
  const gold = Boolean(pick.gold);
  return {
    id,
    kind: pick.kind,
    label: pick.kind,
    gold,
    x,
    y,
    born: Date.now(),
  };
}
