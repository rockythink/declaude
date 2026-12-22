"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { downloadCanvas, drawShareCard } from "@/lib/share-card";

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

const KINDS: { kind: TargetKind; label: string; gold?: boolean }[] = [
  { kind: "refund", label: "拒绝退款" },
  { kind: "safety", label: "违反安全条款" },
  { kind: "closed", label: "对话已结束" },
  { kind: "bill", label: "+$250 被吞" },
  { kind: "gold", label: "追回 $250", gold: true },
];

const LIFE_MS = 3400;
const GOLD_LIFE_MS = 4600;

export function VentGame({ loggedIn }: { loggedIn: boolean }) {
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
    const text = target.gold ? "退钱!" : currentCombo >= 3 ? "暴击!" : `+${gained}`;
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
    score >= 320 ? "达里奥最怕的维权战神" : score >= 180 ? "追讨 $250 先锋" : score >= 80 ? "拒退官话粉碎机" : "刚学会砸章的路人";

  function saveScore() {
    const canvas = drawShareCard({
      kicker: "抵制 Anthropic",
      title: title,
      score: `$${recovered}`,
      lines: [`虚拟追回 $${recovered}`, `暴击拒退官话 ${hits} 次`, "追讨 $250 · 爆锤拒退官话"],
    });
    downloadCanvas(canvas, "boycott-game-score.png");
  }

  async function postScore() {
    setShare("正在贴上墙…");
    const res = await fetch("/api/posts", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        body: `泄愤小游戏战绩：虚拟追回 $${recovered}，暴击拒退官话 ${hits} 次。称号：${title}`,
        tag: "纯粹泄愤",
      }),
    });
    const data = (await res.json()) as { error?: string };
    setShare(res.ok ? "战绩已贴上墙" : (data.error ?? "没贴上"));
  }

  return (
    <section className="vent-game" aria-label="泄愤小游戏">
      <div className="game-head">
        <h2>爆锤拒退官话</h2>
        <button type="button" className="chip" onClick={() => setMuted((value) => !value)}>
          {muted ? "已静音" : "音效开"}
        </button>
      </div>
      <div className="game-hud" aria-live="polite">
        <span>
          <small>计时</small>
          <b>{phase === "play" ? `${left}s` : "30s"}</b>
        </span>
        <span>
          <small>得分</small>
          <b>{score}</b>
        </span>
        <span>
          <small>虚拟追回</small>
          <b>${recovered}</b>
        </span>
        <span className={combo > 1 ? "combo-badge on" : "combo-badge"}>
          <small>连击</small>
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
                {target.label}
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
            <p>30 秒 · 追讨 $250</p>
            <span>砸中拒退官话，把虚拟退款砸回来。</span>
          </div>
        ) : null}
        {phase === "done" ? (
          <div className="game-panel">
            <p className="game-badge">{title}</p>
            <strong>虚拟追回 ${recovered}</strong>
            <span>暴击拒退官话 {hits} 次</span>
          </div>
        ) : null}
      </div>
      {phase !== "play" ? (
        <div className="game-controls">
          <button type="button" className="btn" onClick={start}>
            {phase === "done" ? "再来一局" : "开始砸章"}
          </button>
          {phase === "done" ? (
            <>
              <button type="button" className="btn ghost" onClick={saveScore}>
                保存战绩图片
              </button>
              {loggedIn ? (
                <button type="button" className="btn ghost" onClick={() => void postScore()}>
                  把战绩发到吐槽墙
                </button>
              ) : (
                <a className="btn ghost" href="/login">
                  登录后发战绩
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
    label: pick.label,
    gold,
    x,
    y,
    born: Date.now(),
  };
}
