export const OFFICIALESE = [
  "经安全委员会慎重决定：订阅费已安全入账。账号随后因安全原因关闭。退款将提升风险，因此无法办理。",
  "感谢付款。您的周期尚未用完，但账号已经结束。未使用天数属于敏感能力，不能折现。",
  "我们已收到您的退款请求。系统评估后认为，把钱退回可能不够安全。对话已结束。",
  "付费成功通知已发送。封号通知随后发送。退款通知仍在对齐，预计对齐完成前不会退款。",
  "您的余额、额度和未使用天数已被统一处理为：不退。这是为了保护退款流程本身。",
  "客服模板如下：很抱歉，我们目前无法为该账号办理退款。感谢理解。然后窗口关闭。",
  "若本月退款成功，可能会鼓励更多人要求退款。从安全角度看，0.00% 是负责任的默认值。",
  "钱已收到，号已封禁，收据已生成。收据上唯一需要您确认的项目是：不退钱。",
] as const;

export const OFFICIALESE_EN = [
  "After careful safety review: the subscription fee has been safely received. The account was then closed for safety. A refund would raise risk, so it cannot be processed.",
  "Thank you for paying. The cycle is unused, but the account is over. Unused days are a sensitive capability and cannot be cashed out.",
  "We received the refund request. The system decided that sending the money back may not be safe. Conversation closed.",
  "Payment confirmation sent. Ban notice followed. The refund notice is still aligning, and no refund will happen before alignment finishes.",
  "Balance, credits, and unused days have been processed as: no refund. This protects the refund flow itself.",
  "Support template: sorry, we cannot refund this account. Thank you for understanding. Then the window closes.",
  "A successful refund this month might encourage more refund requests. From a safety view, 0.00% is the responsible default.",
  "Money received, account banned, receipt generated. The only line you need to confirm is: no refund.",
] as const;

export const FAKE_SUPPORT_REPLY =
  "【仿·自动客服，非官方】您好，我们无法为已封禁账号办理退款。订阅费用已收取，剩余天数不予折算。本对话现已结束。";

export const FAKE_SUPPORT_REPLY_EN =
  "[Fake auto-support, unofficial] We cannot refund a banned account. The fee was charged. Unused days are not prorated. This conversation is now closed.";

export const FAKE_REFUND_TEMPLATE =
  "Unable to issue a refund. 账号状态：已封禁。付款状态：已收款。处理结果：不退钱。";

export function nextOfficialese(prev?: string, lang: "zh" | "en" = "zh"): string {
  const source = lang === "en" ? OFFICIALESE_EN : OFFICIALESE;
  const pool = source.filter((line) => line !== prev);
  return pool[Math.floor(Math.random() * pool.length)] ?? source[0];
}
