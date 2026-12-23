export const FLIP_CARDS = [
  { front: "AI Safety First", zh: "确保您的 $250 安全落袋", en: "Keep your $250 safe. In our pocket." },
  { front: "禁止虐待 Claude", enFront: "Do not abuse Claude", zh: "善待 AI，暴打付费人类", en: "Be nice to the model. Bill the humans." },
  { front: "Constitutional AI", zh: "宪法保护模型，条款收割钱包", en: "The constitution protects the model. The terms empty the wallet." },
  { front: "Violating Terms of Service", zh: "封号理由机密，退款门都没有", en: "Ban reason classified. Refund door does not exist." },
  { front: "Supported Countries Policy", zh: "扣款面向全球，封号精准制导", en: "Billing is global. Bans are precision-guided." },
  { front: "Conversation Closed by Fin", zh: "没有人工客服，别问，问就是已结单", en: "No human support. Don't ask. Ticket closed." },
] as const;

export const SHAME_CARDS = [
  {
    handle: "Kalshi",
    mark: "禁",
    line: "达里奥称虐待 Claude 违反服务条款",
    en: "Dario says abusing Claude violates the terms of service",
    url: "https://x.com/Kalshi/status/2134320351454589164",
  },
  {
    handle: "secfathy",
    mark: "封",
    line: "付完 Ultra，不到 1 小时永封且拒退",
    en: "Paid for Ultra, permanently banned in under an hour, refund refused",
    url: "https://x.com/secfathy/status/2132022645541503018",
  },
  {
    handle: "errore0",
    mark: "$",
    line: "银行拒付后，Anthropic 仍争那 $100",
    en: "After the bank chargeback, Anthropic still fought to keep the $100",
    url: "https://x.com/errore0/status/2134663911089582284",
  },
  {
    handle: "DanielDumbrill",
    mark: "停",
    line: "刚付完就停号，未用订阅和 $200 API 拒退",
    en: "Cancelled right after payment; unused plan and $200 API credits not refunded",
    url: "https://x.com/DanielDumbrill/status/2134827299635921187",
  },
  {
    handle: "Polymarket",
    mark: "#",
    line: "限制开发新模型后，#DeClaude 抵制扩散",
    en: "After new-model limits, the #DeClaude boycott spread",
    url: "https://x.com/Polymarket/status/2134328152948084901",
  },
  {
    handle: "thdxr",
    mark: "撤",
    line: "公开号召公司把 Claude 全面下线",
    en: "Publicly told companies to get off Claude",
    url: "https://x.com/thdxr/status/2134322394785349721",
  },
] as const;

export type RoastLang = "zh" | "en";

export type RoastBits = {
  bonks: number;
  risk: number | null;
  usd: string;
};

const ZH_TEMPLATES = [
  "我支持暂停续费 Claude。平台决定终止原因，而原因会影响退款。请把规则、账单和复核入口写在一起。{usd} #DeClaude {url}",
  "同一款模型，默认推理强度也会变。Claude Code 在 2026 年 4 月回滚了这次调整。希望每个任务都能查到当时的设置。#DeClaude {url}",
  "训练用的书从哪来？读过 Bartz 案裁定，我想看到作者能逐本查询的数据来源记录。#DeClaude {url}",
  "愿意参与模型改进，也应该能自己选数据保留多久。#DeClaude {url}",
  "在 DeClaude 的模拟客服窗口，敲了 {bonks} 次，还是没等到人工。{risk} #DeClaude {url}",
  "模拟退款转了人工，人工下班了。{bonksLine} #DeClaude {url}",
];

const EN_TEMPLATES = [
  "I support pausing Claude renewals. The reason for termination can affect a refund. Show the rule, the calculation and the review process together. {usd}#DeClaude {url}",
  "Claude Code reverted a default reasoning change in April 2026. I want a record of the settings used for each task. #DeClaude {url}",
  "After reading the Bartz order, I want authors to be able to trace how each book got into a training library. #DeClaude {url}",
  "Let people choose how long their data is kept separately from whether they help train a model. #DeClaude {url}",
  "I knocked {bonks} times at DeClaude’s parody support desk. Still waiting for a human. {risk}#DeClaude {url}",
  "I reached a human on the mock refund desk. They clocked out. {bonksLine}#DeClaude {url}",
];

export function roastCount(lang: RoastLang) {
  return lang === "zh" ? ZH_TEMPLATES.length : EN_TEMPLATES.length;
}

export function buildRoast(lang: RoastLang, index: number, bits: RoastBits, siteUrl: string) {
  const templates = lang === "zh" ? ZH_TEMPLATES : EN_TEMPLATES;
  const template = templates[index % templates.length] ?? templates[0];
  const bonksLine =
    lang === "zh" ? `我已敲了 ${bits.bonks} 下。` : `Bonks so far: ${bits.bonks}. `;
  const risk =
    bits.risk == null
      ? ""
      : lang === "zh"
        ? `本地风险分 ${bits.risk}/100。`
        : `Local ban-risk score: ${bits.risk}/100. `;
  const usd = bits.usd
    ? lang === "zh"
      ? `未退 $${bits.usd}。`
      : `Unrefunded: $${bits.usd}. `
    : "";
  return template
    .replaceAll("{bonks}", String(bits.bonks))
    .replaceAll("{bonksLine}", bonksLine)
    .replaceAll("{risk}", risk)
    .replaceAll("{usd}", usd)
    .replaceAll("{url}", siteUrl)
    .replace(/\s+/g, " ")
    .trim();
}
