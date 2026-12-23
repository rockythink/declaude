export const rulingUrl = "https://www.documentcloud.org/documents/25982181-authors-v-anthropic-ruling/";
export const coverageUrl = "https://www.theverge.com/news/692015/anthropic-wins-a-major-fair-use-victory-for-ai-but-its-still-in-trouble-for-stealing-books";

export const issues = [
  {
    id: "refund-terms",
    zh: {
      title: "同样是停用，退款结果为什么不同？",
      brief: "官网订阅被终止，平台是否认定你违约，会影响剩余费用能否退回。",
      record: "2025 年 10 月 8 日生效的英文消费者条款第 12 节写明，因违反条款而被终止访问的订阅者无权获得退款。若 Anthropic 因其他原因主动终止官网购买的订阅，条款约定按剩余期限比例退款。应用商店购买的订阅另按相应平台条款处理。具体情况还取决于适用地区和法律。",
      context: "第 8 节提到人工审核，并指向申诉渠道。暂停访问、终止服务和用户自行取消续订是三种不同情形。单凭一个无法登录的页面，无法判断这笔钱应该怎样处理。",
      view: "平台决定如何给一次停用定性，这个决定又直接影响用户能否拿回钱。我们要求每次终止通知都列出适用条款、剩余款项的算法和复核入口。如果复核推翻原决定，账单也应同步更正。",
    },
    en: {
      title: "Who decides whether you get a refund?",
      brief: "Anthropic’s consumer terms tie the fate of unused fees to the reason for termination.",
      record: "Section 12 of the English consumer terms effective October 8, 2025 says subscribers lose refund eligibility if Anthropic terminates access for a violation. When the company ends a web subscription for another reason, the terms provide for a prorated refund of the remaining period. App store purchases follow the distributor’s terms. Region and applicable law also matter.",
      context: "Section 8 describes human review and points to an appeals process. Suspension, termination and cancellation by the subscriber are distinct events. A failed login alone cannot establish a refund outcome.",
      view: "The company classifies the incident, and that classification affects the money a customer can recover. Each termination notice should identify the rule, show the calculation for unused time and offer a review path. Reversing a decision should also correct the bill.",
    },
    sources: [
      { zh: "消费者条款 · 第 6、8、12 节", en: "Consumer terms · §§ 6, 8, 12", url: "https://www.anthropic.com/legal/consumer-terms" },
    ],
  },
  {
    id: "quality",
    zh: {
      title: "谁替开发者决定速度和质量的取舍？",
      brief: "2026 年 3 月，Claude Code 把两款模型的默认推理强度从高调到中，4 月改回。",
      record: "Anthropic 在 4 月 23 日的复盘中写道，3 月 4 日，Claude Code 将 Sonnet 4.6 和 Opus 4.6 的默认推理强度从高改为中。用户反馈后，公司于 4 月 7 日恢复原设置。另有缓存和系统提示词变更影响了部分用户。该次复盘明确排除了 API。",
      context: "公司称初衷是缩短长时间等待，曾在产品内解释调整，也允许用户更改设置。公司承认这次取舍有误，称相关问题已于 4 月 20 日修复，并宣布为所有订阅用户重置用量额度。",
      view: "一支团队用同一个模型名验收代码，默认推理强度变了，就可能得重跑昨天的测试。我们认可回滚和额度重置。更有用的保障是让团队锁定默认值，并且能查到每次任务实际使用的设置。",
    },
    en: {
      title: "Who trades reasoning depth for speed?",
      brief: "Claude Code lowered the default reasoning effort for two models in March 2026 and restored it in April.",
      record: "In its April 23 review, Anthropic says Claude Code switched Sonnet 4.6 and Opus 4.6 from high to medium effort by default on March 4. It reverted the change on April 7 after user feedback. Separate caching and system prompt changes also affected some users. The company says the API was unaffected.",
      context: "Anthropic cited long waits, explained the change in the product and let users adjust the setting. It called the tradeoff a mistake, reported all three issues fixed by April 20 and announced a usage limit reset for all subscribers.",
      view: "A team testing the same model by name may need to rerun yesterday’s checks when the default changes. The rollback and usage reset helped. Teams should also be able to pin defaults and see which settings each task actually used.",
    },
    sources: [
      { zh: "Anthropic · 2026 年 4 月复盘", en: "Anthropic · April 2026 review", url: "https://www.anthropic.com/research/april-23-postmortem" },
    ],
  },
  {
    id: "training-data",
    zh: {
      title: "训练用的书，从哪里来？",
      brief: "Bartz 案裁定记载，Anthropic 从盗版网站下载了数百万本书的副本。",
      record: "2025 年 6 月 23 日，美国加州北区联邦地区法院在 Bartz 案的裁定中记载，Anthropic 从盗版网站下载了数百万本书的副本，也购买并扫描了纸书。法院认可案涉训练用途的合理使用抗辩，但没有接受以未来可能训练为由、下载盗版副本建立永久书库的抗辩。",
      context: "Anthropic 主张合理使用，法院支持了其中一部分。案件随后达成和解，2026 年 7 月 20 日获法院最终批准。和解没有把所有 AI 训练定性为侵权。",
      view: "读者能看到模型成绩，作者却很难追溯自己的作品怎样进入书库。我们希望 Anthropic 按数据来源披露获取方式、授权依据和保留期限，让作者能查询具体作品并要求纠错。",
    },
    en: {
      title: "Where did the books come from?",
      brief: "The Bartz order documents millions of book copies downloaded from pirate sites.",
      record: "The June 23, 2025 order in Bartz records that Anthropic downloaded millions of book copies from pirate sites and also bought and scanned print books. The court accepted fair use for the training at issue. It rejected the argument that possible future training justified downloading pirated copies for a permanent library.",
      context: "Anthropic’s fair use defense succeeded in part. The parties later settled, with final court approval on July 20, 2026. The settlement did not decide the legality of AI training in general.",
      view: "Readers can see model benchmarks. Authors should have a similarly direct way to trace their work. We want disclosures about acquisition, permission and retention for each collection, plus a way for authors to check titles and correct errors.",
    },
    sources: [
      { zh: "联邦法院裁定", en: "District court order", url: rulingUrl },
      { zh: "和解管理方公告", en: "Settlement administrator", url: "https://anthropiccopyrightsettlement.com/" },
      { zh: "The Verge 报道", en: "The Verge", url: coverageUrl },
    ],
  },
  {
    id: "retention",
    zh: {
      title: "愿意帮忙训练，就要接受五年留存吗？",
      brief: "2025 年公告将个人用户同意训练后的数据留存期从 30 天延长至五年。",
      record: "Anthropic 在 2025 年 8 月的更新公告中说明，Free、Pro 和 Max 用户若同意将数据用于模型改进，新建或继续的对话及编程会话适用五年留存期。公告称，未同意的用户沿用原有的 30 天期限。该公告排除了 API 等商业条款下的服务。",
      context: "Anthropic 解释，模型开发周期长，持续使用一致的数据有助于改进模型和安全措施。用户可修改偏好，删除的对话将不用于未来训练。这里讨论的是这次公告里的训练选择，其他数据处理场景可能另有规则。",
      view: "我愿意贡献一次排错记录，也可能希望三个月后就清掉它。我们希望训练授权和留存时长可以分别选择，尤其是会带入工作资料的编程会话。",
    },
    en: {
      title: "Why bundle training consent with five years of retention?",
      brief: "Anthropic’s consumer announcement tied a longer retention period to the choice to help improve models.",
      record: "In August 2025, Anthropic announced five-year retention for new or resumed chats and coding sessions when Free, Pro or Max users allow model improvement. The announcement described a 30-day period for those declining and excluded commercial services such as the API.",
      context: "Anthropic cited long development cycles, consistency and safety improvements. Users can change their preferences, and the company says deleted conversations will be excluded from future training. Other data handling scenarios may have separate rules.",
      view: "I might contribute a debugging session and still want it gone in three months. Training permission and retention duration deserve separate choices, especially when coding sessions can include work material.",
    },
    sources: [
      { zh: "Anthropic · 消费者条款与隐私更新", en: "Anthropic · Consumer privacy update", url: "https://www.anthropic.com/news/updates-to-our-consumer-terms" },
    ],
  },
  {
    id: "training-exceptions",
    zh: {
      title: "关了训练开关，还有哪些例外？",
      brief: "消费者条款保留两类训练用途，涉及用户反馈和被标记作安全审查的材料。",
      record: "2025 年 10 月 8 日生效的英文消费者条款写明，即使在账号设置里退出训练，用户就材料提交反馈，或材料被标记作安全审查时，Anthropic 仍会将相关材料用于训练。",
      context: "条款列出的安全目的包括识别有害内容、执行政策和推进安全研究。这里说的是相关材料，不能据此断言退出设置对所有对话都无效。",
      view: "用户点下差评，可能只想纠正一次错误。我们要求在提交反馈前明确显示会交出哪段对话、用途是什么，并提供只报错、不贡献训练材料的选项。",
    },
    en: {
      title: "What gets trained on after you opt out?",
      brief: "The consumer terms retain exceptions for feedback and material flagged for safety review.",
      record: "Under the English consumer terms effective October 8, 2025, Anthropic says it will still train on relevant material if you give feedback on it or if it is flagged for safety review, even after an account-level opt-out.",
      context: "Anthropic identifies harmful-content detection, policy enforcement and safety research as purposes for review. The exceptions do not establish that every conversation goes into training.",
      view: "A thumbs-down can mean a user just wants an error fixed. Show exactly what will be shared before submission and offer a way to report mistakes without contributing training material.",
    },
    sources: [{ zh: "消费者条款 · 材料的使用", en: "Consumer terms · Our use of Materials", url: "https://www.anthropic.com/legal/consumer-terms" }],
  },
  {
    id: "prepaid-credits",
    zh: {
      title: "预付的钱，为什么一年就过期？",
      brief: "商业额度条款规定，用量额度不可退款，一年到期，客户销户时余额失效。",
      record: "Anthropic 的补充额度条款规定，购买的用量额度自确认通知发出或额度发放之日起一个日历年到期。客户自行关闭账户时，剩余额度自动失效，无法恢复。",
      context: "条款把额度定义为没有现金价值的服务额度。促销额度可以有不同期限。这里只讨论引用该条款的协议，个人订阅月费应另行核对。",
      view: "小团队往往为上线高峰提前充值，项目延期就可能白付一笔钱。我们希望结账页显示逐笔到期日期，到期前主动提醒，并允许未使用的付费余额延期或退回。",
    },
    en: {
      title: "Why does prepaid usage expire?",
      brief: "Purchased usage credits are nonrefundable, expire after a year and lapse if the customer closes the account.",
      record: "Under Anthropic’s Supplemental Credit Terms, usage credits expire one calendar year after confirmation or issuance. If the customer closes the account, remaining credits expire automatically and cannot be recovered.",
      context: "Anthropic assigns credits no cash value. Promotions can have different deadlines. These rules apply to agreements incorporating these terms. Monthly consumer subscriptions have separate rules.",
      view: "A small team might prepay for a launch that slips. Show expiry dates for each purchase at checkout, send advance reminders and let customers extend or recover unused paid balances.",
    },
    sources: [{ zh: "Anthropic · 补充额度条款", en: "Supplemental Credit Terms", url: "https://www.anthropic.com/legal/credit-terms" }],
  },
  {
    id: "regional-access",
    zh: {
      title: "人在支持地区，为什么仍会受限？",
      brief: "企业的注册地、总部和控制权，都可能影响海外员工使用 Claude。",
      record: "2026 年 11 月 12 日生效的地区政策把限制延伸到由不支持地区的个人或实体直接或间接多数持有或控制的组织。即使员工身处支持地区，通过这类组织使用服务仍受限制。",
      context: "Anthropic 在 2025 年 9 月的公告中以中国等地为例，提到数据、情报和模型能力转移风险。企业控制权规则不能直接等同于按员工国籍封禁个人账户。",
      view: "跨国团队可能在采购后才发现某个子公司用不了。我们要求在签约前提供资格核对，拒绝时标明适用条件，允许纠正股权信息，并给受影响的团队留出导出时间。",
    },
    en: {
      title: "In a supported country and still shut out?",
      brief: "Incorporation, headquarters and corporate control can affect staff access abroad.",
      record: "The regional policy effective November 12, 2026 covers entities directly or indirectly majority-owned or controlled by people or entities in unsupported regions. Staff using the service through those entities are covered even in supported locations.",
      context: "In September 2025 Anthropic cited data, intelligence and technology transfer risks, naming China among its examples. This corporate rule does not establish a blanket personal ban by nationality.",
      view: "A multinational can discover too late that a subsidiary cannot use a purchase. Offer eligibility checks before signing, identify the criterion applied, accept ownership corrections and leave time to export work.",
    },
    sources: [
      { zh: "支持地区政策", en: "Supported Regions Policy", url: "https://www.anthropic.com/legal/supported-regions" },
      { zh: "销售限制公告", en: "Sales restrictions announcement", url: "https://www.anthropic.com/news/updating-restrictions-of-sales-to-unsupported-regions" },
    ],
  },
  {
    id: "competition",
    zh: {
      title: "谁来界定你做的产品算不算竞品？",
      brief: "消费者条款禁止使用服务开发竞品，条文还列举了 AI 模型开发和训练。",
      record: "英文消费者条款在允许使用范围中，禁止使用服务或帮助他人使用服务开发与其竞争的产品或服务。相关条文明确提及开发或训练人工智能及机器学习算法或模型。",
      context: "这是对如何使用消费者服务的合同限制。它不能证明 Anthropic 禁止所有用户在别处开发模型，也不能直接代替商业 API 客户签订的协议。",
      view: "让 Claude 解释论文、排查训练脚本、批量生成样本，风险各不相同。我们要求公开典型边界案例，让开发者在投入工作之前就能判断用途是否获准。",
    },
    en: {
      title: "Who decides if your project competes?",
      brief: "Consumer terms restrict competing uses and explicitly mention AI model development and training.",
      record: "The permitted-use provisions bar using the service, or helping others use it, to develop competing products or services. The provision specifically lists developing or training AI and machine learning algorithms or models.",
      context: "This is a restriction on use of the consumer service. It does not establish a ban on independent work elsewhere or settle the terms of a separate commercial API agreement.",
      view: "Explaining a paper, debugging a training script and generating a dataset raise different questions. Publish worked examples so developers can check boundaries before committing time.",
    },
    sources: [{ zh: "消费者条款 · 使用限制", en: "Consumer terms · Permitted use", url: "https://www.anthropic.com/legal/consumer-terms" }],
  },
  {
    id: "routing",
    zh: {
      title: "同一个 Sonnet 4，为什么突然答差了？",
      brief: "2025 年 8 月 31 日最严重的一小时，16% 的 Sonnet 4 请求被错路由。",
      record: "据 Anthropic 复盘，部分短上下文请求被发送到为百万 token 上下文配置的服务器，导致回复质量下降。同一会话的后续请求还可能继续落到错误的服务器。",
      context: "公司称 9 月 4 日部署修复，随后分平台完成推送。16% 是受影响最严重的一小时内的请求占比，不代表整个月的用户比例，也没有证据表明这是故意降质。",
      view: "重试也可能碰上同一个问题。我们希望平台提供按请求查询的故障记录，并对确认受影响的付费请求主动返还额度。",
    },
    en: {
      title: "Why did the same Sonnet 4 suddenly get worse?",
      brief: "At the worst hour on August 31, 2025, routing errors affected 16% of Sonnet 4 requests.",
      record: "Anthropic traced degraded answers to short-context requests reaching servers configured for a million-token context. Follow-up messages could keep hitting that same server.",
      context: "Anthropic deployed a fix on September 4 and rolled it out across platforms. The figure measures requests during the worst hour, not users across the month. The report gives no evidence of deliberate degradation.",
      view: "Retrying could reproduce the same failure. Let customers check affected requests against an incident log and automatically credit confirmed failures.",
    },
    sources: [{ zh: "Anthropic · 2025 年 9 月复盘", en: "September 2025 postmortem", url: "https://www.anthropic.com/research/a-postmortem-of-three-recent-issues" }],
  },
  {
    id: "defense",
    zh: {
      title: "国防合作的红线，谁来监督？",
      brief: "Anthropic 公布美国国防部原型协议，金额上限为 2 亿美元。",
      record: "2025 年 7 月 14 日，Anthropic 宣布获得美国国防部为期两年的原型开发协议，用于探索国家安全用途。2 亿美元是协议上限，不能当成已经支付的金额。",
      context: "2026 年 2 月，CEO Dario Amodei 公开反对美国国内大规模监控，并称当时的前沿模型不够可靠，无法用于全自主武器。协议本身不能证明 Claude 已用于这两种用途。",
      view: "当系统进入公众无法直接检查的场景，公司的自我承诺尤其需要外部验证。我们要求公布独立监督机制、被拒用途的汇总数据和发生越界时的停用流程。",
    },
    en: {
      title: "Who checks the limits on defense work?",
      brief: "Anthropic announced a US defense prototype agreement with a $200 million ceiling.",
      record: "On July 14, 2025, Anthropic announced a two-year prototype agreement with the US Department of Defense to explore national security uses. The ceiling does not tell us how much was paid.",
      context: "In February 2026 CEO Dario Amodei opposed mass domestic surveillance and said frontier models were then too unreliable for fully autonomous weapons. The agreement alone does not establish that Claude was used for either purpose.",
      view: "When the public cannot inspect a deployment, independent checks matter more. Publish how oversight works, aggregate refusals by use and explain how deployments are suspended if a boundary is crossed.",
    },
    sources: [
      { zh: "美国国防部协议公告", en: "Defense agreement announcement", url: "https://www.anthropic.com/news/anthropic-and-the-department-of-defense-to-advance-responsible-ai-in-defense-operations" },
      { zh: "Amodei 的声明", en: "Amodei’s statement", url: "https://www.anthropic.com/news/statement-department-of-war" },
    ],
  },
] as const;
