import { DISCLAIMER, RULES } from "@/lib/constants";

export default function RulesPage() {
  return (
    <article className="rules-page">
      <p className="desk-kicker">墙规 · 比安全条款好懂</p>
      <h1>社区规则</h1>
      <p>{DISCLAIMER}</p>
      <ol>
        {RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ol>
      <p>恶搞、批评、抵制与泄愤都欢迎。请把矛头对准产品、服务、公开话术，不要对准私人生活。</p>
    </article>
  );
}
