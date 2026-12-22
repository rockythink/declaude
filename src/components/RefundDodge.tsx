"use client";

import { useRef, useState } from "react";
import { t } from "@/lib/copy";
import { REFUND_EXCUSES } from "@/lib/roast";
import { useLang } from "./LangProvider";

export function RefundDodge() {
  const { lang } = useLang();
  const copy = t(lang);
  const stage = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const lock = useRef(0);
  const [pos, setPos] = useState({ x: 18, y: 58 });
  const [tries, setTries] = useState(0);
  const [excuse, setExcuse] = useState("");
  const [toast, setToast] = useState(false);

  function dodge() {
    const now = Date.now();
    if (now - lock.current < 280) return;
    lock.current = now;
    const box = stage.current?.getBoundingClientRect();
    const btn = button.current?.getBoundingClientRect();
    if (!box || !btn) return;
    const maxX = Math.max(8, box.width - btn.width - 8);
    const maxY = Math.max(8, box.height - btn.height - 8);
    let x = 8 + Math.random() * maxX;
    let y = 8 + Math.random() * maxY;
    if (Math.abs(x - pos.x) < 36 && Math.abs(y - pos.y) < 28) {
      x = Math.min(maxX, x + 48);
      y = Math.min(maxY, y + 32);
    }
    setPos({ x, y });
    const pool = REFUND_EXCUSES[lang];
    setExcuse(pool[Math.floor(Math.random() * pool.length)] ?? pool[0]);
    setTries((count) => {
      const next = count + 1;
      if (next >= 5) setToast(true);
      return next;
    });
  }

  return (
    <section className="refund-dodge" aria-label={copy.refundTitle}>
      <div className="roast-head">
        <h2>{copy.refundTitle}</h2>
        <p>
          {copy.refundTries}: {tries} {copy.times} · {copy.refundPaid}: $0.00
        </p>
      </div>
      <div className="refund-stage" ref={stage}>
        <button
          ref={button}
          type="button"
          className="refund-btn"
          style={{ left: pos.x, top: pos.y }}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") dodge();
          }}
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse") dodge();
          }}
          onClick={(event) => {
            event.preventDefault();
            if (event.detail === 0) dodge();
          }}
        >
          {copy.refundBtn}
        </button>
      </div>
      {excuse ? <p className="excuse-pill">{excuse}</p> : <p className="excuse-pill idle">{copy.refundIdle}</p>}
      {toast ? <p className="achieve-toast">{copy.refundWin}</p> : null}
    </section>
  );
}
