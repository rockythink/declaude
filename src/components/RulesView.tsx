"use client";

import { ShareX } from "@/components/ShareX";
import { useLang } from "./LangProvider";

export function RulesView() {
  const { copy } = useLang();
  return (
    <article className="rules-page">
      <p className="desk-kicker">{copy.rulesKicker}</p>
      <div className="module-actions"><h1>{copy.rulesTitle}</h1><ShareX path="/rules" title={copy.rulesTitle} /></div>
      <p>{copy.disclaimer}</p>
      <ol>
        <li>{copy.rule1}</li>
        <li>{copy.rule2}</li>
        <li>{copy.rule3}</li>
        <li>{copy.rule4}</li>
      </ol>
      <p>{copy.rulesClose}</p>
    </article>
  );
}
