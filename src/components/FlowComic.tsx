"use client";

import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

const STEPS = [
  { n: "①", key: "flow1", kind: "bill" },
  { n: "②", key: "flow2", kind: "ban" },
  { n: "③", key: "flow3", kind: "bot" },
  { n: "④", key: "flow4", kind: "end" },
] as const;

export function FlowComic() {
  const copy = t(useLang().lang);
  return (
    <section className="flow-comic" aria-label={copy.flowAria}>
      <h2>{copy.flowTitle}</h2>
      <ol>
        {STEPS.map((step) => (
          <li key={step.n}>
            <StepIcon kind={step.kind} no={copy.flowNo} />
            <b>{step.n}</b>
            <span>{copy[step.key]}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function StepIcon({ kind, no }: { kind: (typeof STEPS)[number]["kind"]; no: string }) {
  if (kind === "bill") {
    return (
      <svg viewBox="0 0 88 88" aria-hidden="true">
        <rect x="16" y="10" width="56" height="68" fill="#fff8ee" stroke="#1b1612" strokeWidth="3" />
        <path d="M26 28h36M26 40h28M26 52h32" stroke="#1b1612" strokeWidth="3" />
        <text x="44" y="70" textAnchor="middle" fontSize="14" fontWeight="800" fill="#c4160c">
          $250
        </text>
      </svg>
    );
  }
  if (kind === "ban") {
    return (
      <svg viewBox="0 0 88 88" aria-hidden="true">
        <circle cx="44" cy="44" r="28" fill="#fff8ee" stroke="#c4160c" strokeWidth="6" />
        <path d="M26 62 L62 26" stroke="#c4160c" strokeWidth="6" />
        <rect x="30" y="34" width="28" height="20" rx="3" fill="#1b1612" />
      </svg>
    );
  }
  if (kind === "bot") {
    return (
      <svg viewBox="0 0 88 88" aria-hidden="true">
        <rect x="18" y="22" width="52" height="40" rx="8" fill="#1b1612" />
        <circle cx="34" cy="40" r="4" fill="#f3ead8" />
        <circle cx="54" cy="40" r="4" fill="#f3ead8" />
        <path d="M34 52h20" stroke="#d97757" strokeWidth="3" />
        <rect x="28" y="64" width="32" height="12" fill="#c4160c" />
        <text x="44" y="73" textAnchor="middle" fontSize="8" fill="#fff8ee">
          {no}
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 88 88" aria-hidden="true">
      <path d="M16 20h56v36H40L28 70V56H16z" fill="#fff8ee" stroke="#1b1612" strokeWidth="3" />
      <path d="M30 34h28M30 44h18" stroke="#1b1612" strokeWidth="3" />
      <circle cx="62" cy="58" r="12" fill="#c4160c" />
      <path d="M56 58h12" stroke="#fff8ee" strokeWidth="3" />
    </svg>
  );
}
