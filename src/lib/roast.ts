export const SITE_URL = "https://unclaude.apps.grok.bot";

export const REFUND_EXCUSES = {
  zh: [
    "检测到您未向 Claude 微笑，疑似违反安全条款",
    "您的 $250 正在守护全人类安全，暂不支持退还",
    "Fin 机器人：本对话已自动关闭，祝您愉快",
    "收钱支持全球，退款仅限火星",
    "申诉已驳回（原因：我们不想说）",
  ],
  en: [
    "You did not smile at Claude. Possible terms violation.",
    "Your $250 is guarding humanity. Refunds unsupported.",
    "Fin: this conversation closed itself. Have a nice day.",
    "Charges go worldwide. Refunds are Mars-only.",
    "Appeal rejected. Reason: we would rather not say.",
  ],
} as const;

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
  "达里奥说虐待 Claude 违反条款。付费用户被永封、退款却没下文。我已敲了 {bonks} 下。{risk}{usd} #DeClaude #BoycottAnthropic {url}",
  "@secfathy 说刚付完 Ultra、白名单刚过，不到 1 小时就永封，而且还拒退。这叫安全？{bonksLine} #DeClaude #BoycottAnthropic {url}",
  "@errore0：12 月 10 日付钱，11 日封号，拒退之后 Anthropic 还去银行争那 $100。{usd} #DeClaude #BoycottAnthropic {url}",
  "@DanielDumbrill：订阅刚付完就被停，未用完的订阅和额外 $200 API 余额都不退。{risk} #DeClaude #BoycottAnthropic {url}",
  "#DeClaude 已经在 X 上烧起来了。@Polymarket 记下了抵制扩散，@thdxr 则喊公司把 Claude 下线。{risk} #BoycottAnthropic {url}",
  "退款按钮我追了半天，Fin 只回「对话已结束」。实退 $0.00。{bonksLine}继续抵制 Anthropic。 #DeClaude #BoycottAnthropic {url}",
];

const EN_TEMPLATES = [
  "Dario says abusing Claude violates the terms. Paying users get banned and the refund never shows up. I have bonked {bonks} times. {risk}{usd} #DeClaude #BoycottAnthropic {url}",
  "@secfathy paid for Ultra, got approved, then was permanently banned in under an hour — and refused a refund. Safety? {bonksLine} #DeClaude #BoycottAnthropic {url}",
  "@errore0 paid Dec 10, got banned Dec 11, was refused a refund, and Anthropic still fought the bank over $100. {usd} #DeClaude #BoycottAnthropic {url}",
  "@DanielDumbrill: subscription cancelled right after payment, unused plan and $200 in API credits not refunded. {risk} #DeClaude #BoycottAnthropic {url}",
  "#DeClaude is moving across X. @Polymarket logged the boycott, and @thdxr told companies to get off Claude. {risk} #BoycottAnthropic {url}",
  "I chased the refund button. Fin closed the conversation. Refunded: $0.00. {bonksLine} Still boycotting Anthropic. #DeClaude #BoycottAnthropic {url}",
];

export function roastCount(lang: RoastLang) {
  return lang === "zh" ? ZH_TEMPLATES.length : EN_TEMPLATES.length;
}

export function buildRoast(lang: RoastLang, index: number, bits: RoastBits) {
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
    .replaceAll("{url}", SITE_URL)
    .replace(/\s+/g, " ")
    .trim();
}
