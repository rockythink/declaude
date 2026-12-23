import { useLayoutEffect, useRef, type PointerEvent } from "react";

type Move = "turn" | "shuffle" | "spread" | "stack";
type Drag = { id: number; x: number; y: number; start: number; dx: number; paper: HTMLElement };
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeOut = "cubic-bezier(.2,.72,.22,1)";
const glide = "cubic-bezier(.35,.02,.18,1)";

function sheets(list: HTMLOListElement) {
  return Array.from(list.children) as HTMLElement[];
}

// Read the currently painted position, including any partially finished motion.
function measure(paper: HTMLElement) {
  const matrix = new DOMMatrixReadOnly(getComputedStyle(paper).transform);
  const { left, top, width, height } = paper.getBoundingClientRect();
  return {
    x: left + width / 2, y: top + height / 2,
    w: paper.offsetWidth * Math.hypot(matrix.a, matrix.b),
    h: paper.offsetHeight * Math.hypot(matrix.c, matrix.d),
    angle: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI,
    transform: matrix.toString(),
  };
}

export function usePaperMotion(front: number, spread: boolean, pick: (index: number) => void) {
  const list = useRef<HTMLOListElement>(null);
  const drag = useRef<Drag | null>(null);
  const pending = useRef<{
    move: Move; before: ReturnType<typeof measure>[]; previous: number; direction: number;
  } | null>(null);

  function prepare(move: Move, direction = 1) {
    if (!list.current) return;
    const cards = sheets(list.current);
    pending.current = reduced() ? null : { move, direction, previous: front, before: cards.map(measure) };
    for (const card of cards) {
      card.getAnimations().forEach(a => a.cancel());
      card.style.removeProperty("transform");
    }
    drag.current = null;
  }

  useLayoutEffect(() => {
    const change = pending.current;
    pending.current = null;
    if (!change || !list.current || reduced()) return;
    const { move, before, previous, direction } = change;
    const cards = sheets(list.current);
    const after = cards.map(measure);
    cards.forEach((card, i) => {
      const a = before[i], b = after[i];
      const from = `translate(${a.x - b.x}px, ${a.y - b.y}px) ${b.transform} rotate(${a.angle - b.angle}deg) scale(${a.w / b.w},${a.h / b.h})`;
      const to = b.transform;
      if (move === "spread" || move === "stack") {
        // Map each sheet from its old bounds into its new grid slot (or back).
        const order = spread ? i : cards.length - 1 - i;
        card.animate([{transform: from}, {transform: to}], {
          duration: 410, delay: order * 16, easing: glide, fill: "backwards",
        });
      } else if (move === "shuffle") {
        const order = (i - front + cards.length) % cards.length;
        const side = order % 2 ? -1 : 1;
        card.animate([
          { transform: from, easing: easeOut },
          { transform: `translate(${side * (21 + order * 1.3)}%, -7%) rotate(${side * 12}deg)`, offset: .43, easing: glide },
          { transform: to },
        ], { duration: 510, delay: i === front ? 122 : order * 11, fill: "backwards" });
      } else if (i === previous) {
        // Keep the departing sheet above the new one until their edges separate.
        const exit = `translate(${-direction * 71}%, -6%) rotate(${-direction * 11}deg) scale(1.025)`;
        card.animate([
          { transform: from, easing: easeOut },
          { transform: exit, offset: .4, easing: glide },
          { transform: to },
        ], { duration: 490 });
        card.animate([{ zIndex: 12 }, { zIndex: 12 }], { duration: 196 });
      } else if (i === front) {
        card.animate([
          { transform: from, easing: easeOut },
          { transform: `translate(${direction * 29}%, -3%) rotate(${direction * 6}deg) scale(1.03)`, offset: .4, easing: glide },
          { transform: `translate(${-direction * 1.2}%, 0) rotate(${-direction * .5}deg)`, offset: .86 },
          { transform: to },
        ], { duration: 490 });
      } else if (i !== front && a.transform !== to) {
        card.animate([{transform: from}, {transform: to}], { duration: 320, easing: easeOut });
      }
    });
  }, [front, spread]);

  function onPointerDown(e: PointerEvent<HTMLOListElement>) {
    if (spread || !e.isPrimary || e.button !== 0 || (e.target as Element).closest("a,button")) return;
    const paper = sheets(e.currentTarget)[front];
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, start: e.timeStamp, dx: 0, paper };
  }

  function onPointerMove(e: PointerEvent<HTMLOListElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || !e.buttons) return;
    const dx = e.clientX - d.x;
    if (!d.dx) {
      if (Math.max(Math.abs(dx), Math.abs(e.clientY - d.y)) < 7) return;
      if (Math.abs(dx) < Math.abs(e.clientY - d.y) * 1.3) {
        drag.current = null;
        return;
      }
      e.currentTarget.setPointerCapture(e.pointerId);
      d.paper.getAnimations().forEach(a => a.cancel());
    }
    d.dx = dx;
    if (!reduced()) {
      const fraction = Math.tanh(dx / d.paper.offsetWidth);
      d.paper.style.transform = `translate(${fraction * 85}%,${-Math.abs(fraction) * 4}%) rotate(${fraction * 12}deg)`;
    }
  }

  function finish(e: PointerEvent<HTMLOListElement>) {
    // Touch devices transfer implicit capture from the original child to the deck.
    if (e.type === "lostpointercapture" && e.target !== e.currentTarget) return;
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const distance = Math.abs(d.dx);
    const speed = distance / Math.max(1, e.timeStamp - d.start);
    if (e.type === "pointerup" && (distance >= Math.min(78, d.paper.offsetWidth * .2) || (distance > 26 && speed > .55))) {
      pick(front + (d.dx < 0 ? 1 : -1));
    } else if (d.paper.style.transform) {
      const start = d.paper.style.transform;
      d.paper.style.removeProperty("transform");
      if (!reduced()) d.paper.animate([{ transform: start }, { transform: "none" }], {
        duration: 285, easing: "cubic-bezier(.23,1.33,.38,1)",
      });
    }
  }

  return { prepare, events: {
    ref: list, onPointerDown, onPointerMove, onPointerUp: finish,
    onPointerCancel: finish, onLostPointerCapture: finish,
  }};
}
