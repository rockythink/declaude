"use client";

import { t } from "@/lib/copy";
import { SHAME_CARDS } from "@/lib/roast";
import { useLang } from "./LangProvider";

export function HallOfShame() {
  const { lang } = useLang();
  const copy = t(lang);
  return (
    <section className="hall-shame" aria-label={copy.shameTitle}>
      <div className="roast-head">
        <h2>{copy.shameTitle}</h2>
        <p>{copy.shameLead}</p>
      </div>
      <div className="shame-grid">
        {SHAME_CARDS.map((card) => (
          <a key={card.url} className="shame-card" href={card.url} target="_blank" rel="noopener noreferrer">
            <span className="shame-mark" aria-hidden="true">
              {card.mark}
            </span>
            <b>@{card.handle}</b>
            <span>{lang === "en" ? card.en : card.line}</span>
            <em>{copy.openPost} ↗</em>
          </a>
        ))}
      </div>
    </section>
  );
}
