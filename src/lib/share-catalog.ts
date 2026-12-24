import type { Locale } from "./lang";

// Stable public IDs. Only published editorial text goes on the cards.
export const homeCards = {
  questions: ["live", "十问 Anthropic", "Ten questions for Anthropic"],
  join: ["join", "写下你的抵制宣言", "Make your case for a boycott"],
  poster: ["poster", "把你的名字签在抵制海报上", "Sign your own protest poster"],
  voices: ["voices", "全球发声现场", "Voices around the world"],
  picks: ["picks", "扣款之后，发生了什么？", "What happened after checkout?"],
  reports: ["refund-cases", "钱退了吗？", "Did they get it back?"],
  letter: ["letter", "客服只回模板？追问这三件事", "Got a canned reply? Ask these three questions"],
  simulator: ["refund-game", "模拟退款：250 美元能追回多少？", "How much of $250 can you get back?"],
  why: ["after-the-joke", "为什么抵制 Claude？", "Why boycott Claude?"],
  translation: ["translation", "双标语录翻牌", "Flip the corporate doublespeak"],
  vote: ["alternatives", "不用 Claude，你用什么？", "What would you use instead?"],
  game: ["roast/game", "30 秒，砸碎拒退章", "Smash the denial stamps in 30 seconds"],
  chat: ["roast/chat", "跟 Fin 聊退款，能撑几轮？", "How long until Fin closes your ticket?"],
  desk: ["roast/desk", "敲敲客服的窗，有人在吗？", "Knock on support’s window. Anybody there?"],
  risk: ["risk", "你的封号风险有多高？", "What’s your mock ban risk?"],
  certificate: ["roast/certificate", "封号结业证书", "The ban graduation certificate"],
  ammo: ["roast/ammo", "一句话吐槽 Claude", "Roast Claude in one line"],
  badges: ["roast/badges", "给你的项目贴上抵制徽章", "A boycott badge for your README"],
  status: ["roast/status", "讽刺状态页：扣款一切正常", "Parody status: billing fully operational"],
  scenes: ["roast/scenes", "名场面", "Claude’s hall of shame"],
  charts: ["roast/charts", "社区图表", "Community charts"],
  numbers: ["roast/numbers", "讽刺数据榜", "Satire in numbers"],
  comic: ["roast/comic", "退款四格漫画", "A refund in four panels"],
  poll: ["roast/poll", "替代工具投票", "Vote for your Claude alternative"],
} as const;
export type HomeCard = keyof typeof homeCards;

export const pageCards = {
  reading: ["为什么抵制 Claude？", "Why boycott Claude?"],
  refunds: ["退款台账", "Refund ledger"],
  wall: ["全球发声现场", "Public commentary on X"],
  archive: ["旧帖存档", "Past posts"],
  rules: ["社区规则", "Community rules"],
  hypocrisy: ["伪君子档案", "The Hypocrisy Files"],
} as const;

export function homeCard(value: unknown): HomeCard | undefined {
  if (typeof value === "string" && Object.hasOwn(homeCards, value)) return value as HomeCard;
}

export function modulePath(id: HomeCard, locale: Locale) {
  return `/?share=${id}&lang=${locale}#${homeCards[id][0]}`;
}

export function postKey(post: { url: string }) {
  return post.url.match(/\/status\/(\d+)/)?.[1] ?? "";
}
