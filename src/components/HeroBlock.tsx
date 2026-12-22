"use client";

import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

export function HeroBlock() {
  const copy = t(useLang().lang);
  return (
    <section className="hero">
      <h1>{copy.hero}</h1>
      <p className="hero-badge">{copy.heroBadge}</p>
    </section>
  );
}
