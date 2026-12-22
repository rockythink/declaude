"use client";

import { useState } from "react";
import { t } from "@/lib/copy";
import { FLIP_CARDS } from "@/lib/roast";
import { useLang } from "./LangProvider";

export function DoublespeakCards() {
  const [open, setOpen] = useState<number | null>(null);
  const { lang } = useLang();
  const copy = t(lang);

  return (
    <section className="doublespeak" aria-label={copy.flipTitle}>
      <div className="roast-head">
        <h2>{copy.flipTitle}</h2>
        <p>{copy.flipLead}</p>
      </div>
      <div className="flip-grid">
        {FLIP_CARDS.map((card, index) => {
          const flipped = open === index;
          const front = lang === "en" && "enFront" in card ? card.enFront : card.front;
          return (
            <button
              key={card.front}
              type="button"
              className={flipped ? "flip-card on" : "flip-card"}
              aria-pressed={flipped}
              onClick={() => setOpen(flipped ? null : index)}
            >
              <span className="flip-inner">
                <span className="flip-face">{front}</span>
                <span className="flip-face flip-back">「{lang === "en" ? card.en : card.zh}」</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
