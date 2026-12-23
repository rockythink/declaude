"use client";

import { useEffect, useRef, type RefObject } from "react";

const size = 600;
const sampleSize = 160;
export type InkPoint = { x: number; y: number; radius: number };

// Sample the printed ink, leaving the paper transparent.
function sample(image: HTMLImageElement) {
  const buffer = document.createElement("canvas");
  buffer.width = buffer.height = sampleSize;
  const ctx = buffer.getContext("2d");
  if (!ctx) return [];
  ctx.drawImage(image, 0, 0, sampleSize, sampleSize);
  const pixels = ctx.getImageData(0, 0, sampleSize, sampleSize).data;
  const points: InkPoint[] = [];
  for (let i = 0; i < pixels.length; i += 4) {
    const ink = (pixels[i] - pixels[i + 1]) / 255;
    if (ink < 0.09) continue;
    points.push({
      x: ((i / 4) % sampleSize + 0.5) * size / sampleSize,
      y: (Math.floor(i / 4 / sampleSize) + 0.5) * size / sampleSize,
      radius: Math.sqrt(ink) * 2.5,
    });
  }
  return points;
}

export function InkArt({ art, lastPrint }: { art: string; lastPrint: RefObject<InkPoint[]> }) {
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const paper = image.current;
    const layer = canvas.current;
    const ctx = layer?.getContext("2d");
    if (!paper || !layer || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    let disposed = false;
    let frame = 0;
    let points: InkPoint[] = [];
    let previous: InkPoint[] = [];
    let start = 0;
    let pointerX = 0;
    let pointerY = 0;
    let lastMove = -Infinity;

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      paper!.style.opacity = "";
      layer!.style.opacity = "0";
    }

    const draw = (now: number) => {
      frame = 0;
      const t = Math.min(1, Math.max(0, (now - start) / 850));
      const force = Math.max(0, 1 - (now - lastMove) / 500);
      if (motion.matches || (t === 1 && force === 0)) {
        reset();
        return;
      }
      const blend = Math.max(force * 0.65, Math.min(1, (1 - t) * 4));
      paper.style.opacity = String(1 - blend);
      layer.style.opacity = String(blend);
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = "#ee4519";
      const progress = t * t * (3 - 2 * t);
      const scatter = Math.sin(Math.PI * progress);
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const target = points[i];
        const source = previous.length ? previous[Math.floor(i * previous.length / points.length)] : target;
        let x = source.x + (target.x - source.x) * progress;
        let y = source.y + (target.y - source.y) * progress;
        if (t < 1) {
          x += Math.sin(i * 17) * scatter * 70;
          y += Math.cos(i * 23) * scatter * 48;
        }
        const dx = x - pointerX;
        const dy = y - pointerY;
        const push = Math.max(0, 1 - (dx * dx + dy * dy) / 8200) * force;
        x += dx * push;
        y += dy * push;
        ctx.moveTo(x + target.radius, y);
        ctx.arc(x, y, target.radius, 0, 2 * Math.PI);
      }
      ctx.fill();
      frame = requestAnimationFrame(draw);
    };

    function move(event: PointerEvent) {
      if (!mouse.matches || motion.matches || !points.length || event.pointerType !== "mouse") return;
      const box = paper!.getBoundingClientRect();
      pointerX = (event.clientX - box.left) * size / box.width;
      pointerY = (event.clientY - box.top) * size / box.height;
      lastMove = performance.now();
      if (!frame) frame = requestAnimationFrame(draw);
    }

    // Trigger the transition only when the print actually enters the viewport.
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      if (!visible) {
        reset();
        return;
      }
      paper.decode().then(() => {
        if (disposed || !visible || motion.matches) return;
        if (!points.length) points = sample(paper);
        if (!points.length || points === lastPrint.current) return;
        previous = lastPrint.current;
        lastPrint.current = points;
        start = performance.now();
        if (!frame) frame = requestAnimationFrame(draw);
      }).catch(() => {
        if (!disposed) reset();
      });
    }, { threshold: 0.2 });
    observer.observe(paper);

    paper.addEventListener("pointermove", move);
    motion.addEventListener("change", reset);
    return () => {
      disposed = true;
      observer.disconnect();
      reset();
      paper.removeEventListener("pointermove", move);
      motion.removeEventListener("change", reset);
    };
  }, [art, lastPrint]);

  return (
    <div className="ink-stage">
      <img ref={image} className="feature-art" src={`/${art}.webp`} width="900" height="900" alt="" loading={art === "receipt" ? "eager" : "lazy"} fetchPriority={art === "receipt" ? "high" : "auto"} />
      <canvas ref={canvas} width={size} height={size} aria-hidden="true" />
    </div>
  );
}
