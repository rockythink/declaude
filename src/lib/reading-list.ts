import type { Lang } from "./lang";
import { coverageUrl, rulingUrl } from "./boycott";

export const articles = [
  {
    id: "grace",
    titleZh: "仁爱机器",
    title: "Machines of Loving Grace",
    byline: "Dario Amodei · 2024-10",
    type: { zh: "创始人长文", en: "Founder essay" },
    url: "https://www.darioamodei.com/essay/machines-of-loving-grace",
    note: {
      zh: "从科学、健康和经济等领域描绘强大 AI 的潜在收益。理解 Anthropic 对技术进步的想象，可以从这篇读起。",
      en: "Amodei sketches the potential benefits of powerful AI across science, health and the economy. Start here for his vision of technological progress.",
    },
  },
  {
    id: "adolescence",
    titleZh: "技术的青春期",
    title: "The Adolescence of Technology",
    byline: "Dario Amodei · 2026-01",
    type: { zh: "创始人长文", en: "Founder essay" },
    url: "https://www.darioamodei.com/essay/the-adolescence-of-technology",
    note: {
      zh: "与上一篇对读。Amodei 在这篇集中讨论强大 AI 的风险，以及企业和公共机构该承担的责任。",
      en: "Read alongside his earlier essay. Amodei turns to the risks of powerful AI and the responsibilities of companies and public institutions.",
    },
  },
  {
    id: "bartz-news",
    titleZh: "合理使用胜诉与盗版书争议",
    title: "Anthropic wins a major fair use victory for AI — but it’s still in trouble for stealing books",
    byline: "Emma Roth / The Verge · 2025-06",
    type: { zh: "媒体报道", en: "Reporting" },
    url: coverageUrl,
    note: {
      zh: "报道 Bartz v. Anthropic 的阶段性裁决，梳理法官如何分别处理训练用途与取得书籍副本的问题。",
      en: "Reporting on the Bartz v. Anthropic ruling and how the judge treated model training and acquisition of book copies separately.",
    },
  },
  {
    id: "scaling",
    titleZh: "负责任的扩展政策",
    title: "Anthropic’s Responsible Scaling Policy",
    byline: "Anthropic",
    type: { zh: "公司政策", en: "Company policy" },
    url: "https://www.anthropic.com/responsible-scaling-policy",
    note: {
      zh: "查看自愿安全框架的历次修订和风险报告。比较版本时，可以关注发布门槛、评估要求与例外何时发生变化。",
      en: "Review the versions of Anthropic’s voluntary safety framework and the accompanying risk reports. Look for changes to release thresholds, evaluations and exceptions.",
    },
  },
  {
    id: "bartz-order",
    titleZh: "Bartz 案合理使用裁定",
    title: "Bartz v. Anthropic · Order on Fair Use",
    byline: "U.S. District Court · 2025-06",
    type: { zh: "法院文件", en: "Court document" },
    url: rulingUrl,
    note: {
      zh: "查阅裁决原文，区分法院已经裁定的事项和当时留下的争议。后续进度可查官方和解网站。",
      en: "Read the order to distinguish the issues the court decided from those that remained disputed at the time. The settlement site tracks later developments.",
    },
  },
] satisfies { id: string; titleZh: string; title: string; byline: string; url: string; type: Record<Lang, string>; note: Record<Lang, string> }[];
