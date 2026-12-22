"use client";

import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

const ROWS = [
  { zh: "信用卡扣款与续费系统", en: "Billing & Auto-Charge", state: "ok", zhState: "Operational (99.999%)", enState: "Operational (99.999%)" },
  { zh: "全自动随机封号系统", en: "Auto-Ban Engine", state: "ok", zhState: "Operational (毫秒级触发)", enState: "Operational (millisecond bans)" },
  { zh: "人工客服与申诉通道", en: "Human Support & Appeals", state: "bad", zhState: "Major Outage (已失联 365+ 天)", enState: "Major Outage (missing 365+ days)" },
  { zh: "退款接口", en: "Refund API", state: "bad", zhState: "Permanently Deprecated", enState: "Permanently Deprecated" },
  { zh: "道德说教博客生成器", en: "Safety Essay Generator", state: "ok", zhState: "Operational", enState: "Operational" },
] as const;

export function StatusPage() {
  const { lang } = useLang();
  const copy = t(lang);
  return (
    <section className="status-page" aria-label={copy.statusTitle}>
      <div className="roast-head">
        <h2>{copy.statusTitle}</h2>
        <p>{copy.statusLead}</p>
      </div>
      <ul className="status-list">
        {ROWS.map((row) => (
          <li key={row.en}>
            <div>
              <i className={row.state === "ok" ? "status-dot ok" : "status-dot bad"} aria-hidden="true" />
              <b>{lang === "zh" ? row.zh : row.en}</b>
              <span>{lang === "zh" ? row.zhState : row.enState}</span>
            </div>
            <i className={row.state === "ok" ? "status-bars ok" : "status-bars bad"} aria-hidden="true">
              {Array.from({ length: 30 }, (_, index) => (
                <em key={index} />
              ))}
            </i>
          </li>
        ))}
      </ul>
    </section>
  );
}
