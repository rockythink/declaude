export type FeaturedPost = {
  name: string;
  handle: string;
  verified: boolean;
  org?: string;
  date: string;
  likes: string;
  reposts: string;
  views: string;
  url: string;
  quote: string;
  takeaway: string;
  takeawayEn: string;
};

export const FEATURED_POSTS: FeaturedPost[] = [
  {
    name: "Polymarket",
    handle: "Polymarket",
    verified: true,
    date: "2026-12-19",
    likes: "20,875",
    reposts: "1,718",
    views: "1.87M",
    url: "https://x.com/Polymarket/status/2134328152948084901",
    quote:
      "BREAKING: Calls to 'declaude' spread across the AI community after Anthropic restricts Claude's ability to help develop new AI models.",
    takeaway: "#DeClaude 抵制潮席卷全球 AI 社区",
    takeawayEn: "#DeClaude boycott spreading across the AI community",
  },
  {
    name: "leo 🐾",
    handle: "synthwavedd",
    verified: true,
    date: "2026-12-16",
    likes: "14,358",
    reposts: "831",
    views: "3.63M",
    url: "https://x.com/synthwavedd/status/2133234949780394325",
    quote:
      "Anthropic banned my Claude account yesterday. I'm an Ultra subscriber and have used their products since the days Claude was available only via Slack. No idea why, given they're extremely opaque...",
    takeaway: "从 Slack 时代用到 Ultra 的老用户，一夜被黑箱封号",
    takeawayEn: "Ultra user since the Slack days, banned overnight with no reason given",
  },
  {
    name: "Gordon",
    handle: "vivigft5",
    verified: true,
    date: "2026-12-19",
    likes: "9,874",
    reposts: "1,341",
    views: "681K",
    url: "https://x.com/vivigft5/status/2134364674254860612",
    quote:
      "致所有计划取消 Anthropic 服务或已被封禁的用户：如果 Anthropic 收了你的钱却没有提供服务，就向信用卡公司发起拒付争议。",
    takeaway: "收钱不提供服务？直接找卡组织发起拒付",
    takeawayEn: "Charged and then cut off? Take the chargeback to the card network",
  },
  {
    name: "dax",
    handle: "thdxr",
    verified: true,
    org: "Anomaly",
    date: "2026-12-19",
    likes: "9,287",
    reposts: "622",
    views: "470K",
    url: "https://x.com/thdxr/status/2134322394785349721",
    quote:
      "they are by far the worst... if you have any influence, get your company off claude and tell their sales people exactly why",
    takeaway: "业内最离谱：号召公司全面下线 Claude",
    takeawayEn: "Worst in the industry: get your company off Claude",
  },
  {
    name: "Mohammed Fathy",
    handle: "secfathy",
    verified: true,
    date: "2026-12-13",
    likes: "6,055",
    reposts: "409",
    views: "750K",
    url: "https://x.com/secfathy/status/2132022645541503018",
    quote:
      "I feel completely scammed by @AnthropicAI. Yesterday, I paid for Claude Ultra, applied for CVP, and got approved. Less than an hour later, permanently banned with zero explanation—and they refuse to refund!",
    takeaway: "刚付完 Ultra 并过审白名单，不到 1 小时永封且拒退",
    takeawayEn: "Paid for Ultra, got approved, banned in under an hour, refund refused",
  },
  {
    name: "Daniel Dumbrill",
    handle: "DanielDumbrill",
    verified: true,
    date: "2026-12-21",
    likes: "6,000",
    reposts: "722",
    views: "215K",
    url: "https://x.com/DanielDumbrill/status/2134827299635921187",
    quote:
      "They cancelled my subscription right after I paid for it, and refuse to refund the unused subscription, or unused additional $200 in API credits. Stay clear of these guys.",
    takeaway: "刚付完月费秒停号，未用订阅 + $200 API 余额全拒退",
    takeawayEn: "Cancelled right after payment; unused plan and $200 API credits not refunded",
  },
  {
    name: "errore",
    handle: "errore0",
    verified: false,
    date: "2026-12-20",
    likes: "5,046",
    reposts: "280",
    views: "226K",
    url: "https://x.com/errore0/status/2134663911089582284",
    quote:
      "anthropic fighting my bank to keep $100. paid dec 10. banned dec 11. no reason, appeal closed, no refund. today they contested my chargeback.",
    takeaway: "10 号付钱 11 号封号拒退，银行拒付居然还反诉抢钱",
    takeawayEn: "Paid Dec 10, banned Dec 11, then Anthropic contested the chargeback",
  },
  {
    name: "Kalshi",
    handle: "Kalshi",
    verified: true,
    date: "2026-12-19",
    likes: "1,652",
    reposts: "55",
    views: "99K",
    url: "https://x.com/Kalshi/status/2134320351454589164",
    quote: "Dario Amodei says abusive treatment of Claude is banned under Anthropic's terms of service",
    takeaway: "达里奥：禁止虐待 AI（但付费人类用户封号不退钱）",
    takeawayEn: "Dario: do not abuse the AI. Paying humans still get banned with no refund",
  },
];
