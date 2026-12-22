"use client";

import { useRef, useState } from "react";
import { REFUND_EXCUSES } from "@/lib/roast";

export function RefundDodge() {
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
    setExcuse(REFUND_EXCUSES[Math.floor(Math.random() * REFUND_EXCUSES.length)] ?? REFUND_EXCUSES[0]);
    setTries((count) => {
      const next = count + 1;
      if (next >= 5) setToast(true);
      return next;
    });
  }

  return (
    <section className="refund-dodge" aria-label="永远点不到的退钱按钮">
      <div className="roast-head">
        <h2>永远点不到的退钱按钮</h2>
        <p>
          尝试退款: {tries} 次 · 实退: $0.00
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
          立即退回 $250
        </button>
      </div>
      {excuse ? <p className="excuse-pill">{excuse}</p> : <p className="excuse-pill idle">把鼠标或手指伸过去试试</p>}
      {toast ? <p className="achieve-toast">🏆 成就解锁：比达里奥更有耐心（实退 $0.00）</p> : null}
    </section>
  );
}
