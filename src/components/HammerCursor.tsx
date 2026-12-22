"use client";

import { useEffect, useRef, useState } from "react";

function inHitZone(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  if (target.closest(".mascot-art")) return true;
  const arena = target.closest(".arena.is-playing");
  if (!arena) return false;
  const control = target.closest("button, a, input, textarea, select");
  if (control && !control.classList.contains("target")) return false;
  return true;
}

export function HammerCursor() {
  const ghost = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [swing, setSwing] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;

    function place(event: PointerEvent) {
      const node = ghost.current;
      if (!node) return;
      node.style.left = `${event.clientX}px`;
      node.style.top = `${event.clientY}px`;
    }

    function show(event: PointerEvent) {
      place(event);
      setVisible(true);
      document.body.classList.add("hammer-live");
    }

    function hide() {
      setVisible(false);
      setSwing(false);
      document.body.classList.remove("hammer-live");
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      if (!inHitZone(event.target)) {
        hide();
        return;
      }
      show(event);
    }

    function onDown(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !inHitZone(event.target)) {
        hide();
        return;
      }
      show(event);
      setSwing(true);
    }

    function onUp() {
      setSwing(false);
    }

    function onLeave(event: PointerEvent | MouseEvent) {
      if (event.target === document.documentElement || event.target === document.body) hide();
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", hide, true);
    document.documentElement.addEventListener("pointerleave", hide);
    document.documentElement.addEventListener("mouseleave", hide);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", hide, true);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.documentElement.removeEventListener("mouseleave", hide);
      document.removeEventListener("pointerleave", onLeave);
      document.body.classList.remove("hammer-live");
    };
  }, []);

  return (
    <div
      ref={ghost}
      className={`hammer-ghost${visible ? " on" : ""}${swing ? " swing" : ""}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40">
        <rect x="6" y="3" width="24" height="14" rx="4" fill="#DC2626" stroke="#191918" strokeWidth="1.7" />
        <rect x="15.5" y="15" width="6" height="18" rx="2.2" fill="#D7B07A" stroke="#191918" strokeWidth="1.7" />
        <circle cx="12.5" cy="10" r="1.5" fill="#191918" />
        <circle cx="23.5" cy="10" r="1.5" fill="#191918" />
        <path d="M15 13.2 Q18 15.2 21 13.2" fill="none" stroke="#191918" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
