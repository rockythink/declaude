"use client";

import { useState } from "react";
import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

const TYPES = ["no-claude", "unclaude", "no-refund", "boycott"] as const;

export function BadgeMaker() {
  const copy = t(useLang().lang);
  const [copied, setCopied] = useState("");

  async function copyMarkdown(type: string) {
    const markdown = `[![${type}](https://unclaude.apps.grok.bot/api/badge?type=${type})](https://unclaude.apps.grok.bot)`;
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(type);
    } catch {
      setCopied("");
    }
  }

  return (
    <section id="badges" tabIndex={-1} className="badge-maker" aria-label={copy.badgeTitle}>
      <div className="roast-head">
        <h2>{copy.badgeTitle}</h2>
        <p>{copy.badgeLead}</p>
      </div>
      <div className="badge-grid">
        {TYPES.map((type) => (
          <article key={type} className="badge-card">
            <a href="https://unclaude.apps.grok.bot">
              <img src={`/api/badge?type=${type}`} alt={type} height={20} />
            </a>
            <code>{`[![${type}](https://unclaude.apps.grok.bot/api/badge?type=${type})](https://unclaude.apps.grok.bot)`}</code>
            <button type="button" className="chip" onClick={() => void copyMarkdown(type)}>
              {copied === type ? copy.ammoCopied : copy.badgeCopy}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
