"use client";

import { ShareX } from "@/components/ShareX";
import { useState } from "react";
import { FLIP_CARDS } from "@/lib/roast";
import { useLang } from "./LangProvider";

export function DoublespeakCards() {
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);
  const { lang, copy, tr } = useLang();

  const card = FLIP_CARDS[index];
  const front = lang === "en" && "enFront" in card ? card.enFront : card.front;
  function move(delta: number) {
    setFlipped(false);
    setIndex((current) => (current + delta + FLIP_CARDS.length) % FLIP_CARDS.length);
  }

  return (
    <details className="translation" id="translation"><summary>{copy.flipTitle}</summary>
      <div className="roast-head">

        <p>{copy.flipLead}</p>
      </div>
      <div className="card-deck">
        <button type="button" onClick={() => move(-1)} aria-label={tr(lang === "zh" ? "上一张" : "Previous card")}>←</button>
        <button type="button" className={flipped ? "flip-card on" : "flip-card"}
          aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
          <span className="flip-inner" aria-live="polite">
            <span className="flip-face" aria-hidden={flipped}>{tr(front)}</span>
            <span className="flip-face flip-back" aria-hidden={!flipped}>{tr(lang === "en" ? card.en : card.zh)}</span>
          </span>
        </button>
        <button type="button" onClick={() => move(1)} aria-label={tr(lang === "zh" ? "下一张" : "Next card")}>→</button>
      </div>
      <ShareX card="translation" />
      <div className="deck-foot">
        <span>{index + 1} / {FLIP_CARDS.length}</span>

      </div>
    </details>
  );
}
