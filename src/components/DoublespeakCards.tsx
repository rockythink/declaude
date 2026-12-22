"use client";

import { useState } from "react";
import { FLIP_CARDS } from "@/lib/roast";

export function DoublespeakCards() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="doublespeak" aria-label="达里奥双标语录翻译机">
      <div className="roast-head">
        <h2>达里奥双标语录翻译机</h2>
        <p>点一下翻面。正面是公开话术，背面是本站恶搞翻译。</p>
      </div>
      <div className="flip-grid">
        {FLIP_CARDS.map((card, index) => {
          const flipped = open === index;
          return (
            <button
              key={card.front}
              type="button"
              className={flipped ? "flip-card on" : "flip-card"}
              aria-pressed={flipped}
              onClick={() => setOpen(flipped ? null : index)}
            >
              <span className="flip-inner">
                <span className="flip-face">{card.front}</span>
                <span className="flip-face flip-back">「{card.back}」</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
