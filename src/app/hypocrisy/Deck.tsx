"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLang } from "@/components/LangProvider";

export function Deck({ children, titles }: { children: ReactNode; titles: string[] }) {
  const reel = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { tr, lang } = useLang();
  const zh = lang === "zh";

  useEffect(() => {
    const screen = reel.current!;
    const cards = Array.from(screen.querySelectorAll("section"));
    let frame = 0;
    let active = -1;
    function update() {
      frame = 0;
      const middle = screen.scrollTop + screen.clientHeight / 2;
      const next = cards.findIndex(card => card.offsetTop + card.offsetHeight > middle);
      if (next < 0 || active === next) return;
      cards[active]?.removeAttribute("data-current");
      active = next;
      const card = cards[next];
      card.dataset.current = "true";
      setIndex(next);
      const button = screen.nextElementSibling?.querySelectorAll("div button")[next];
      if (button instanceof HTMLElement && button.parentElement) {
        const track = button.parentElement;
        track.scrollLeft = button.offsetLeft - (track.clientWidth - button.offsetWidth) / 2;
      }
      const url = new URL(location.href);
      url.searchParams.set("file", card.id);
      url.hash = card.id;
      history.replaceState(history.state, "", url);
    }
    function sync() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function fromLink() {
      const id = location.hash.slice(1) || new URL(location.href).searchParams.get("file");
      const card = cards.find(card => card.id === id);
      screen.scrollTop = card?.offsetTop ?? 0;
      update();
    }
    function key(event: KeyboardEvent) {
      if (event.ctrlKey || event.altKey || event.metaKey || event.defaultPrevented ||
          (event.target as Element).closest(".masthead")) return;
      const delta = ["ArrowRight","ArrowDown","PageDown"].includes(event.key) ? 1 :
        ["ArrowLeft","ArrowUp","PageUp"].includes(event.key) ? -1 : 0;
      if (!delta) return;
      const current = cards[active];
      // Let tall cards scroll to their remaining text before advancing.
      if (!current) return;
      if (current.offsetHeight > screen.clientHeight + 2) {
        const remaining = delta > 0
          ? current.offsetTop + current.offsetHeight - screen.scrollTop - screen.clientHeight
          : screen.scrollTop - current.offsetTop;
        if (remaining > 2) {
          event.preventDefault();
          screen.scrollBy({ top: delta * Math.min(remaining, screen.clientHeight * .8) });
          return;
        }
      }
      event.preventDefault();
      go(active + delta);
    }
    const motion = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    function tilt(event: PointerEvent) {
      if (!motion.matches) return;
      const x = event.clientX / window.innerWidth;
      const y = event.clientY / window.innerHeight;
      screen.style.setProperty("--turn", (x * 10 - 5) + "deg");
      screen.style.setProperty("--pitch", (4 - y * 8) + "deg");
      screen.style.setProperty("--shine", (x * 160 - 30) + "%");
    }
    function reset() {
      for (const name of ["--turn", "--pitch", "--shine"]) screen.style.removeProperty(name);
    }
    fromLink();
    screen.addEventListener("pointermove", tilt);
    screen.addEventListener("pointerleave", reset);
    screen.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("hashchange", fromLink);
    window.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(frame);
      screen.removeEventListener("pointermove", tilt);
      screen.removeEventListener("pointerleave", reset);
      screen.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("hashchange", fromLink);
      window.removeEventListener("keydown", key);
    };
  }, []);

  function go(n: number) {
    const card = reel.current?.querySelectorAll("section")[n];
    if (!card) return;
    reel.current?.scrollTo({
      top: card.offsetTop,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  return <>
    <div className="file-reel" ref={reel} tabIndex={0} aria-labelledby="files-title">{children}</div>
    <div className="file-controls" dir="ltr">
      <button disabled={!index} onClick={() => go(index - 1)} aria-label={tr(zh ? "上一问" : "Previous question")}>↑</button>
      <output>{String(index + 1).padStart(2,"0")} / {String(titles.length).padStart(2,"0")}</output>
      <div>{titles.map((title, i) => <button key={i} title={title} aria-label={title} aria-current={i === index ? "step" : undefined} onClick={() => go(i)} />)}</div>
      <button onClick={() => go((index + 1) % titles.length)}
        aria-label={index === titles.length - 1 ? titles[0] : tr(zh ? "下一问" : "Next question")}>
        {index === titles.length - 1 ? "↺" : "↓"}
      </button>
    </div>
  </>;
}
