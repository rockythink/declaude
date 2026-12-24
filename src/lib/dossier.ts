const terms = "https://www.anthropic.com/legal/consumer-terms";
export const files = [
  {
    id: "training-data", date: "2025-10-08", source: terms, ref: "§ 3",
    quote: "To infringe, misappropriate, or violate intellectual property or other legal rights",
    zh: [
      "版权这把尺子，量到自己就弯了？",
      "Anthropic 禁止用户侵犯知识产权。可在 Bartz 案中，法院认可了案涉训练的合理使用抗辩，却没认可它从盗版网站下载数百万本书的副本来建库。",
      "别拿训练那半场的胜诉给书库挡枪。哪本书从哪儿来、凭什么留，敢不敢让作者逐本查？",
    ],
    en: [
      "Does copyright stop at your library door?",
      "Anthropic prohibits copyright infringement. In Bartz, the court accepted fair use for the training at issue but rejected that defense for building a library of millions of pirated book copies.",
      "Stop waving the training ruling at a library question. Which copy did you take, from where, and on whose authority? Let the authors check.",
    ],
  },
  {
    id: "training-exceptions", date: "2025-10-08", source: terms, ref: "§§ 4–5",
    quote: "We appreciate feedback",
    zh: [
      "点个差评，就算给你送训练材料了？",
      "第 5 节说，评价回答会连同相关对话一起保存。第 4 节说，即使退出训练，反馈涉及的材料仍会用于训练。",
      "我点的是「答错了」，不是「送你一份训练材料」。一个差评吃两遍，谁允许你替我省掉第二次同意？",
    ],
    en: [
      "When did a thumbs-down become a training contribution?",
      "Section 5 says rating an answer saves the conversation as feedback. Section 4 says material associated with feedback will be used for training even after opting out. It also lists a safety-review exception.",
      "I clicked “wrong answer.” Who gave you permission to turn the same click into a training contribution? Give me a report-only button.",
    ],
  },
  {
    id: "retention", date: "2025-08-28", quote: "You’re always in control of this setting",
    zh: [
      "我只勾了一次同意，五年是谁替我勾的？",
      "公告写明，Free、Pro 和 Max 用户若同意训练，新建或续聊的对话会保留五年，拒绝则为 30 天。用户可改设置，已删除对话不用于未来训练。",
      "我愿意帮你排一次错，没打算把聊天记录陪嫁五年。把训练授权和留存期限拆开，让我自己选。",
    ],
    en: [
      "I picked the setting. Who picked five years?",
      "For Free, Pro and Max, the announcement paired opting in with five-year retention for new or resumed chats and coding sessions. Declining kept the 30-day period. Users could change settings and exclude deleted chats from future training.",
      "I volunteered one debugging session. Who signed me up for five years? Separate the two decisions.",
    ],
  },
  {
    id: "quality", date: "2026-04-23", quote: "We never intentionally degrade our models",
    zh: [
      "你说模型没变，我买的是模型还是干活的工具？",
      "为减少等待，Claude Code 在 2026 年 3 月把两款模型的默认推理强度从高调到中，4 月改回。同月，压缩回复的提示词又影响了编程质量，四天后撤回。",
      "额度能重置，通宵重跑测试的人能重置吗？把每次任务到底用了什么配置写进账单，别让用户替你做盲测。",
    ],
    en: [
      "Same model. Did I get the same tool?",
      "Claude Code lowered default reasoning effort for two models on March 4 to reduce delays, then reversed it on April 7. A separate brevity instruction hurt coding quality from April 16 to 20. Anthropic said the API was unaffected and announced a usage reset.",
      "You reset my quota. Can you reset the night I spent rerunning tests? Put the configuration on the receipt. Stop giving customers blind tests.",
    ],
  },
  {
    id: "routing", date: "2025-09-17", quote: "an extremely high bar",
    zh: [
      "你的服务器走错路，凭什么让我改八遍提示词？",
      "2025 年 8 月 31 日，最严重的一小时里，16% 的 Sonnet 4 请求被发往错误类型的服务器。重试还可能再撞上。故障已修复，没有证据显示公司故意降质。",
      "复盘能精确到小时，退额度怎么就不能精确到请求？把受影响的调用列出来，别等用户一笔笔讨。",
    ],
    en: [
      "If the bar is so high, why do users have to guess?",
      "Anthropic acknowledged missing its own standard. In the worst hour on August 31, 2025, 16% of Sonnet 4 requests were misrouted. Retries could hit the same server. The bug was fixed. The report does not establish deliberate degradation.",
      "You traced the failure to an hour. Trace the credits to the requests. Why should the customer chase every cent?",
    ],
  },
  {
    id: "defense", date: "2025-07-14", quote: "Our commitment to responsible AI deployment",
    zh: [
      "军用红线，你自己画、自己查、自己打分？",
      "美国国防部原型协议上限 2 亿美元。CEO 后来公开反对美国国内大规模监控，也反对当时把前沿模型用于全自主武器。协议本身不能证明这两种用途已发生。",
      "公开拒绝值得肯定。可谁能查到你拒绝了几次？给出独立审查机制和叫停权限，别让公众靠读 CEO 的声明做审计。",
    ],
    en: [
      "Who can check your military red lines?",
      "Anthropic announced a two-year US defense prototype agreement with a $200 million ceiling, not a payout. In February 2026 its CEO opposed mass domestic surveillance and using then-current frontier models in fully autonomous weapons. The agreement does not prove either use.",
      "Saying no in public matters. How many requests did you refuse? Who checks? A CEO statement is a poor substitute for an audit.",
    ],
  },
  {
    id: "refund-terms", date: "2025-10-08", source: terms, ref: "§ 12", quote: "without notice",
    zh: [
      "封号你判，剩下的钱也归你判？",
      "按消费者条款，因违约被终止访问的订阅者无权退款。若公司因其他原因主动终止官网订阅，则按剩余期限退费。应用商店另有规则。",
      "同一笔钱，换个终止理由就能从应退变成不退。哪条规则、哪次行为、谁复核？别让用户拿着一封模板邮件猜自己花钱买了什么罪名。",
    ],
    en: [
      "You decide the ban. You decide the refund too?",
      "Termination for a violation means no subscription refund under the consumer terms. For other company-initiated terminations, web subscribers get a prorated refund. Store rules differ.",
      "One label can wipe out a refund. Name the rule, the incident and the reviewer. A form email is a lousy receipt for a verdict.",
    ],
  },
  {
    id: "prepaid-credits", date: "2024-03-04", source: "https://www.anthropic.com/legal/credit-terms", quote: "no cash value",
    zh: [
      "收钱时是真金白银，退款时就没现金价值？",
      "补充额度条款规定，用量额度不退款，通常自确认或发放起一年到期。客户销户，余额也会失效。这是服务额度条款，个人订阅另算。",
      "项目延期，你连一行代码都没跑，倒计时却一天没停。敢不敢把「没用完也不退」印得和付款按钮一样大？",
    ],
    en: [
      "My cash was real at checkout. What happened?",
      "Under the supplemental terms, usage credits are nonrefundable and expire after one year. Closing the account also voids credits. These terms cover credits, not monthly subscriptions.",
      "The project stalled. You ran nothing. The clock kept billing my balance in time. Make the expiry warning as big as the buy button.",
    ],
  },
  {
    id: "competition", date: "2025-10-08", source: terms, ref: "§ 3", quote: "compete with our Services",
    zh: [
      "欢迎开发者，直到开发者变成对手？",
      "消费者条款禁止用服务开发竞品，列举了开发或训练 AI 模型。它约束服务的使用，不等于禁止所有人在别处开发模型。",
      "读论文、调脚本、跑对照实验，哪一步突然成了抢生意？你把禁令写进合同，就别把边界留给开发者拿账号去试。",
    ],
    en: [
      "Developers welcome. Competitors, not so much?",
      "The consumer terms bar using the service to develop competing products, including AI model development or training. This restriction concerns use of the service.",
      "Reading papers? Debugging? Running a comparison? You wrote the ban. Draw the line before a developer has to find it by losing an account.",
    ],
  },
  {
    id: "regional-access", date: "2026-11-12", source: "https://www.anthropic.com/legal/supported-regions", quote: "regardless of whether such individuals are physically located in a supported region",
    zh: [
      "地图上写着支持，翻完股权表才算数？",
      "地区政策也看组织的多数所有权和控制权。若组织受不支持地区的个人或实体控制，即使员工身在支持地区，通过该组织使用也可能受限。",
      "一张绿色地图回答不了我能不能开工。把资格核验放在签约前，别把翻股权表的功课甩给已经接完系统的工程师。",
    ],
    en: [
      "The map says yes. The cap table says no?",
      "The policy also considers majority ownership and control. Personnel using the service through a restricted organization can be affected even when physically in a supported region.",
      "A country list can’t tell my team whether we can work. Check eligibility before the contract, not after engineers wire up the product.",
    ],
  },
  {
    id: "capacity", date: "2025-10-08", source: terms, ref: "§ 12", quote: "decrease capacity limits",
    zh: [
      "我的年费锁一年，你的额度锁几天？",
      "消费者条款保留增减容量限制和移除功能的权利。公司说停供服务会争取提前通知，也列出紧急例外。这里说的是合同授权，不代表每次都降了额度。",
      "付款前让我仔细核对订单，付款后你却能改清单。缩水多少可以退差价？给个数字，别只给自己留后门。",
    ],
    en: [
      "My annual fee is fixed. How long are my limits fixed?",
      "Section 12 reserves room to lower capacity limits and remove features. Anthropic aims to give notice before ending a service, with exceptions. This is a contractual right, not a claim that every limit fell.",
      "I have to check the order before paying. You can change the package afterward. How much can disappear before I get money back?",
    ],
  },
  {
    id: "liability", date: "2025-10-08", source: terms, ref: "§ 11", quote: "SIX MONTHS",
    zh: [
      "让我拿它干正事，出事赔多少倒算得挺细？",
      "在法律允许范围内，消费者条款把累计责任上限设为损失首次发生前六个月的相关付费与 100 美元中的较高者。部分地区可能不适用。",
      "你能把自己的风险精确算到美元。下次演示 Claude 能替我干多少活，也把这行小字投到同一块大屏上。",
    ],
    en: [
      "You put a price on your risk. What about mine?",
      "Where permitted, section 11 caps aggregate liability at the greater of $100 or relevant payments over the preceding six months. Local law may displace the cap.",
      "You priced your downside to the dollar. Put that number on the same slide as the pitch about how much work I can hand over.",
    ],
  },
  {
    id: "risk-access", date: "2026-07-08", source: "https://www.anthropic.com/responsible-scaling-policy", ref: "v3.4", quote: "at least 200 Anthropic employees",
    zh: [
      "报告喊透明，谁能看全文却换了规矩？",
      "安全政策 3.4 版把未删节风险报告的内部分享要求，从所有常规权限员工改为至少 200 名员工。公开版须标出删节处。200 是下限，不能据此推算实际读者人数。",
      "两百名员工里，有多少能当面说「你们算错了」？谁选读者，谁记录异议，谁保证反对意见能送到拍板的人手里？",
    ],
    en: [
      "Who gets to read the parts you cut?",
      "Version 3.4 changed required access to unredacted reports from all regular-clearance staff to at least 200 employees. Public reports must flag cuts. The minimum does not tell us actual readership.",
      "Who picks those readers? How many can say you got it wrong? Show how a dissenting view reaches the person deciding whether to ship.",
    ],
  },
  {
    id: "safety-goals", date: "2026-02-24", source: "https://www.anthropic.com/news/responsible-scaling-policy-v3", ref: "v3.0", quote: "nonbinding but publicly-declared",
    zh: [
      "安全目标没达成，谁有权踩刹车？",
      "Anthropic 把前沿安全路线图的目标称为公开但不具约束力。12 月 10 日的更新说，自动化研发门槛对应的五项目标完成四项，对齐子目标尚未完成。",
      "用户少守一条规矩，账号可能就没了。你的安全作业少交一项，哪一步必须停？请把后果写得和用户条款一样清楚。",
    ],
    en: [
      "Miss a safety goal. Who can hit the brakes?",
      "Anthropic calls roadmap goals public but nonbinding. Its December 10 update reported four of five automated R&D threshold goals complete, with the alignment subgoal unfinished.",
      "A customer can lose access over one broken rule. When you miss a safety goal, what has to stop? Spell out the consequences as clearly as you do for users.",
    ],
  },
] as const;
