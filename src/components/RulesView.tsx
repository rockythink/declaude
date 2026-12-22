"use client";

import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

export function RulesView() {
  const copy = t(useLang().lang);
  return (
    <article className="rules-page">
      <p className="desk-kicker">{copy.rulesKicker}</p>
      <h1>{copy.rulesTitle}</h1>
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
