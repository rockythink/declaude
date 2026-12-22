export const SITE_NAME = "抵制 Anthropic";
export const SITE_TAGLINE = "封号不退钱 · #DeClaude";
export const DISCLAIMER = "独立恶搞社区 · 非官方 · 与 Anthropic 无关联";
export const GITHUB_URL = "https://github.com/rockythink/unclaude";

export const PRIMARY_TAG = "封号不退钱";

export const TAGS = [
  "封号不退钱",
  "无故封号",
  "申诉驳回",
  "拒不退款",
  "地区限制",
  "客服敷衍",
  "替代方案",
  "纯粹泄愤",
  "太安全了",
  "对话已结束",
] as const;

export type Tag = (typeof TAGS)[number];

export const REACTIONS = [
  { kind: "banned", label: "我也被封了" },
  { kind: "refund", label: "退钱！" },
  { kind: "safe", label: "太安全了哥" },
  { kind: "left", label: "已转投别家" },
] as const;

export type ReactionKind = (typeof REACTIONS)[number]["kind"];

export const STAMPS: Record<string, string> = {
  封号不退钱: "已收款 · 已封号 · 不退钱",
  无故封号: "违反安全条款",
  申诉驳回: "申诉已关闭",
  拒不退款: "拒不退款",
  地区限制: "地区暂不受理",
  客服敷衍: "对话已结束",
  替代方案: "已阅，不转人工",
  纯粹泄愤: "经慎重决定",
  太安全了: "太安全了哥",
  对话已结束: "对话已结束",
};

export const RULES = [
  "欢迎恶搞、批评、抵制与泄愤，矛头对准产品、服务、公开话术与公开言行。",
  "禁止人肉搜索、公开他人住址、电话、证件、私人账号等隐私信息。",
  "禁止暴力威胁、煽动伤害，以及任何违法内容。",
  "仿客服回复和官话生成器都是玩笑，不是真的官方通道。请勿冒充他人或发布垃圾广告。",
] as const;

export const SESSION_COOKIE = "bw_session";
export const SESSION_DAYS = 30;

export const FEATURED_VIEWS = "7.8M+";

export const LIMITS = {
  usernameMin: 2,
  usernameMax: 20,
  passwordMin: 8,
  passwordMax: 72,
  emailMax: 120,
  postMin: 2,
  postMax: 2000,
  replyMin: 1,
  replyMax: 1000,
  feedPageSize: 30,
  lostUsdMax: 100000,
  unusedDaysMax: 3660,
} as const;
