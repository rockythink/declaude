export const rulingUrl = "https://www.documentcloud.org/documents/25982181-authors-v-anthropic-ruling/";
export const coverageUrl = "https://www.theverge.com/news/692015/anthropic-wins-a-major-fair-use-victory-for-ai-but-its-still-in-trouble-for-stealing-books";

export const issues = [
  {
    id: "refund-terms",
    zh: {
      title: "封号你说了算，剩下的钱也你说了算？",
      brief: "官网订阅被终止，平台是否认定你违约，会影响剩余费用能否退回。",
      record: "2025 年 10 月 8 日生效的英文消费者条款第 12 节写明，因违反条款而被终止访问的订阅者无权获得退款。若 Anthropic 因其他原因主动终止官网购买的订阅，条款约定按剩余期限比例退款。应用商店购买的订阅另按相应平台条款处理。具体情况还取决于适用地区和法律。",
      context: "第 8 节提到人工审核，并指向申诉渠道。暂停访问、终止服务和用户自行取消续订是三种不同情形。单凭一个无法登录的页面，无法判断这笔钱应该怎样处理。",
      view: "你一句“违反条款”，就可能决定我剩下的订阅费能不能退。那就把哪一条、怎么算、找谁复核写进通知。判错了，账也得改，别让我再开一张工单追钱。",
    },
    en: {
      title: "You cut off my access. You get to keep the money too?",
      brief: "Anthropic’s consumer terms tie the fate of unused fees to the reason for termination.",
      record: "Section 12 of the English consumer terms effective October 8, 2025 says subscribers lose refund eligibility if Anthropic terminates access for a violation. When the company ends a web subscription for another reason, the terms provide for a prorated refund of the remaining period. App store purchases follow the distributor’s terms. Region and applicable law also matter.",
      context: "Section 8 describes human review and points to an appeals process. Suspension, termination and cancellation by the subscriber are distinct events. A failed login alone cannot establish a refund outcome.",
      view: "If calling it a violation can cost me the rest of my subscription, show me the rule, the math and who can review it. If you reverse the decision, fix the bill without making me file another ticket.",
    },
    sources: [
      { zh: "消费者条款 · 第 6、8、12 节", en: "Consumer terms · §§ 6, 8, 12", url: "https://www.anthropic.com/legal/consumer-terms" },
    ],
  },
  {
    id: "quality",
    zh: {
      title: "谁允许你替我把推理强度从高调到中？",
      brief: "2026 年 3 月，Claude Code 把两款模型的默认推理强度从高调到中，4 月改回。",
      record: "Anthropic 在 4 月 23 日的复盘中写道，3 月 4 日，Claude Code 将 Sonnet 4.6 和 Opus 4.6 的默认推理强度从高改为中。用户反馈后，公司于 4 月 7 日恢复原设置。另有缓存和系统提示词变更影响了部分用户。该次复盘明确排除了 API。",
      context: "公司称初衷是缩短长时间等待，曾在产品内解释调整，也允许用户更改设置。公司承认这次取舍有误，称相关问题已于 4 月 20 日修复，并宣布为所有订阅用户重置用量额度。",
      view: "你把设置改回去，重置了额度。那团队熬夜排查、重跑测试的时间呢？让我们锁定默认值，把每次任务实际用的设置写进记录。",
    },
    en: {
      title: "Who told you to turn my reasoning setting down?",
      brief: "Claude Code lowered the default reasoning effort for two models in March 2026 and restored it in April.",
      record: "In its April 23 review, Anthropic says Claude Code switched Sonnet 4.6 and Opus 4.6 from high to medium effort by default on March 4. It reverted the change on April 7 after user feedback. Separate caching and system prompt changes also affected some users. The company says the API was unaffected.",
      context: "Anthropic cited long waits, explained the change in the product and let users adjust the setting. It called the tradeoff a mistake, reported all three issues fixed by April 20 and announced a usage limit reset for all subscribers.",
      view: "You rolled it back and reset usage limits. Great. Who gives the team back the night it spent rerunning tests? Let us pin defaults and see which settings each job used.",
    },
    sources: [
      { zh: "Anthropic · 2026 年 4 月复盘", en: "Anthropic · April 2026 review", url: "https://www.anthropic.com/research/april-23-postmortem" },
    ],
  },
  {
    id: "training-data",
    zh: {
      title: "几百万本书从盗版站搬回来，问过作者吗？",
      brief: "Bartz 案裁定记载，Anthropic 从盗版网站下载了数百万本书的副本。",
      record: "2025 年 6 月 23 日，美国加州北区联邦地区法院在 Bartz 案的裁定中记载，Anthropic 从盗版网站下载了数百万本书的副本，也购买并扫描了纸书。法院认可案涉训练用途的合理使用抗辩，但没有接受以未来可能训练为由、下载盗版副本建立永久书库的抗辩。",
      context: "Anthropic 主张合理使用，法院支持了其中一部分。案件随后达成和解，2026 年 7 月 20 日获法院最终批准。和解没有把所有 AI 训练定性为侵权。",
      view: "你能把模型跑分列到小数点后，作者想查自己的书从哪儿进了你的书库，怎么就这么难？把来源、授权依据和保留期限列出来，让作者逐本查询、纠错。",
    },
    en: {
      title: "Millions of books from pirate sites. Did you ask the authors?",
      brief: "The Bartz order documents millions of book copies downloaded from pirate sites.",
      record: "The June 23, 2025 order in Bartz records that Anthropic downloaded millions of book copies from pirate sites and also bought and scanned print books. The court accepted fair use for the training at issue. It rejected the argument that possible future training justified downloading pirated copies for a permanent library.",
      context: "Anthropic’s fair use defense succeeded in part. The parties later settled, with final court approval on July 20, 2026. The settlement did not decide the legality of AI training in general.",
      view: "You can report benchmarks to a decimal place. Why is it so hard for an author to trace a single book? Show the source, permission and retention period for each title, and let authors correct the record.",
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
      title: "我愿意帮你训练，就得让你留五年？",
      brief: "2025 年公告将个人用户同意训练后的数据留存期从 30 天延长至五年。",
      record: "Anthropic 在 2025 年 8 月的更新公告中说明，Free、Pro 和 Max 用户若同意将数据用于模型改进，新建或继续的对话及编程会话适用五年留存期。公告称，未同意的用户沿用原有的 30 天期限。该公告排除了 API 等商业条款下的服务。",
      context: "Anthropic 解释，模型开发周期长，持续使用一致的数据有助于改进模型和安全措施。用户可修改偏好，删除的对话将不用于未来训练。这里讨论的是这次公告里的训练选择，其他数据处理场景可能另有规则。",
      view: "我愿意贡献一次排错记录，三个月后想把它清掉，怎么就得连训练授权也一起考虑？把两个选项拆开。用不用来训练、留多久，我要自己选。",
    },
    en: {
      title: "Want my help training Claude? Why keep my chats for five years?",
      brief: "Anthropic’s consumer announcement tied a longer retention period to the choice to help improve models.",
      record: "In August 2025, Anthropic announced five-year retention for new or resumed chats and coding sessions when Free, Pro or Max users allow model improvement. The announcement described a 30-day period for those declining and excluded commercial services such as the API.",
      context: "Anthropic cited long development cycles, consistency and safety improvements. Users can change their preferences, and the company says deleted conversations will be excluded from future training. Other data handling scenarios may have separate rules.",
      view: "I might share a debugging session and want it gone in three months. Give me two choices. Can you train on it? How long can you keep it?",
    },
    sources: [
      { zh: "Anthropic · 消费者条款与隐私更新", en: "Anthropic · Consumer privacy update", url: "https://www.anthropic.com/news/updates-to-our-consumer-terms" },
    ],
  },
  {
    id: "training-exceptions",
    zh: {
      title: "我都关了训练，凭什么还拿我的反馈去训练？",
      brief: "消费者条款保留两类训练用途，涉及用户反馈和被标记作安全审查的材料。",
      record: "2025 年 10 月 8 日生效的英文消费者条款写明，即使在账号设置里退出训练，用户就材料提交反馈，或材料被标记作安全审查时，Anthropic 仍会将相关材料用于训练。",
      context: "条款列出的安全目的包括识别有害内容、执行政策和推进安全研究。这里说的是相关材料，不能据此断言退出设置对所有对话都无效。",
      view: "我点差评，是想告诉你答错了。要拿这段对话去训练，先把会提交哪些内容摊开给我看，再给我一个只报错的选项。",
    },
    en: {
      title: "I opted out. Why can you still train on my feedback?",
      brief: "The consumer terms retain exceptions for feedback and material flagged for safety review.",
      record: "Under the English consumer terms effective October 8, 2025, Anthropic says it will still train on relevant material if you give feedback on it or if it is flagged for safety review, even after an account-level opt-out.",
      context: "Anthropic identifies harmful-content detection, policy enforcement and safety research as purposes for review. The exceptions do not establish that every conversation goes into training.",
      view: "I hit thumbs-down because you got it wrong. Before you use that chat for training, show me exactly what goes with the report and give me a feedback-only option.",
    },
    sources: [{ zh: "消费者条款 · 材料的使用", en: "Consumer terms · Our use of Materials", url: "https://www.anthropic.com/legal/consumer-terms" }],
  },
  {
    id: "prepaid-credits",
    zh: {
      title: "我充的是真金白银，凭什么说过期就过期？",
      brief: "商业额度条款规定，用量额度不可退款，一年到期，客户销户时余额失效。",
      record: "Anthropic 的补充额度条款规定，购买的用量额度自确认通知发出或额度发放之日起一个日历年到期。客户自行关闭账户时，剩余额度自动失效，无法恢复。",
      context: "条款把额度定义为没有现金价值的服务额度。促销额度可以有不同期限。这里只讨论引用该条款的协议，个人订阅月费应另行核对。",
      view: "项目延期了，服务器还没用上，预付的钱倒先没了。结账时把每笔到期日亮出来，到期前提醒，没用完的付费余额允许延期或退款。",
    },
    en: {
      title: "My money didn’t expire. Why did my credits?",
      brief: "Purchased usage credits are nonrefundable, expire after a year and lapse if the customer closes the account.",
      record: "Under Anthropic’s Supplemental Credit Terms, usage credits expire one calendar year after confirmation or issuance. If the customer closes the account, remaining credits expire automatically and cannot be recovered.",
      context: "Anthropic assigns credits no cash value. Promotions can have different deadlines. These rules apply to agreements incorporating these terms. Monthly consumer subscriptions have separate rules.",
      view: "The launch slips. The credits run out before the first request. Show expiry dates at checkout, warn us in advance and let us extend or recover unused paid balances.",
    },
    sources: [{ zh: "Anthropic · 补充额度条款", en: "Supplemental Credit Terms", url: "https://www.anthropic.com/legal/credit-terms" }],
  },
  {
    id: "regional-access",
    zh: {
      title: "我人在支持地区，还得看老板是谁？",
      brief: "企业的注册地、总部和控制权，都可能影响海外员工使用 Claude。",
      record: "2026 年 11 月 12 日生效的地区政策把限制延伸到由不支持地区的个人或实体直接或间接多数持有或控制的组织。即使员工身处支持地区，通过这类组织使用服务仍受限制。",
      context: "Anthropic 在 2025 年 9 月的公告中以中国等地为例，提到数据、情报和模型能力转移风险。企业控制权规则不能直接等同于按员工国籍封禁个人账户。",
      view: "难道要等全公司都接进来了，才让海外团队发现自己用不了？签约前就把资格查清楚。拒绝时说明卡在哪一条，给我们纠正股权信息、导出工作的时间。",
    },
    en: {
      title: "I’m in a supported country. Why does it matter who owns my employer?",
      brief: "Incorporation, headquarters and corporate control can affect staff access abroad.",
      record: "The regional policy effective November 12, 2026 covers entities directly or indirectly majority-owned or controlled by people or entities in unsupported regions. Staff using the service through those entities are covered even in supported locations.",
      context: "In September 2025 Anthropic cited data, intelligence and technology transfer risks, naming China among its examples. This corporate rule does not establish a blanket personal ban by nationality.",
      view: "Do we have to roll this out company-wide to find out a subsidiary can’t use it? Check eligibility before we sign, name the rule and give us time to correct ownership records and export our work.",
    },
    sources: [
      { zh: "支持地区政策", en: "Supported Regions Policy", url: "https://www.anthropic.com/legal/supported-regions" },
      { zh: "销售限制公告", en: "Sales restrictions announcement", url: "https://www.anthropic.com/news/updating-restrictions-of-sales-to-unsupported-regions" },
    ],
  },
  {
    id: "competition",
    zh: {
      title: "我花钱写代码，还得先看会不会抢你生意？",
      brief: "消费者条款禁止使用服务开发竞品，条文还列举了 AI 模型开发和训练。",
      record: "英文消费者条款在允许使用范围中，禁止使用服务或帮助他人使用服务开发与其竞争的产品或服务。相关条文明确提及开发或训练人工智能及机器学习算法或模型。",
      context: "这是对如何使用消费者服务的合同限制。它不能证明 Anthropic 禁止所有用户在别处开发模型，也不能直接代替商业 API 客户签订的协议。",
      view: "读论文、调训练脚本、批量生成样本，哪一步踩线？把例子列出来。别让开发者拿一整个项目去猜“竞争”两个字怎么解释。",
    },
    en: {
      title: "I pay to code. Do I have to worry about competing with you?",
      brief: "Consumer terms restrict competing uses and explicitly mention AI model development and training.",
      record: "The permitted-use provisions bar using the service, or helping others use it, to develop competing products or services. The provision specifically lists developing or training AI and machine learning algorithms or models.",
      context: "This is a restriction on use of the consumer service. It does not establish a ban on independent work elsewhere or settle the terms of a separate commercial API agreement.",
      view: "Reading a paper, debugging a training script, generating a dataset. Where’s the line? Publish examples. Don’t make developers bet a whole project on your definition of competition.",
    },
    sources: [{ zh: "消费者条款 · 使用限制", en: "Consumer terms · Permitted use", url: "https://www.anthropic.com/legal/consumer-terms" }],
  },
  {
    id: "routing",
    zh: {
      title: "你把请求发错了，重跑的账算谁的？",
      brief: "2025 年 8 月 31 日最严重的一小时，16% 的 Sonnet 4 请求被错路由。",
      record: "据 Anthropic 复盘，部分短上下文请求被发送到为百万 token 上下文配置的服务器，导致回复质量下降。同一会话的后续请求还可能继续落到错误的服务器。",
      context: "公司称 9 月 4 日部署修复，随后分平台完成推送。16% 是受影响最严重的一小时内的请求占比，不代表整个月的用户比例，也没有证据表明这是故意降质。",
      view: "第一次发错了，再试还可能撞上同一台服务器。我怎么知道该改提示词，还是该等你修？让用户按请求查故障，确认受影响的付费请求主动退额度。",
    },
    en: {
      title: "You misrouted my request. Who pays for the retry?",
      brief: "At the worst hour on August 31, 2025, routing errors affected 16% of Sonnet 4 requests.",
      record: "Anthropic traced degraded answers to short-context requests reaching servers configured for a million-token context. Follow-up messages could keep hitting that same server.",
      context: "Anthropic deployed a fix on September 4 and rolled it out across platforms. The figure measures requests during the worst hour, not users across the month. The report gives no evidence of deliberate degradation.",
      view: "A retry could hit the same server. How many times should I rewrite my prompt before I find out the fault was yours? Let us look up affected requests and credit confirmed failures automatically.",
    },
    sources: [{ zh: "Anthropic · 2025 年 9 月复盘", en: "September 2025 postmortem", url: "https://www.anthropic.com/research/a-postmortem-of-three-recent-issues" }],
  },
  {
    id: "defense",
    zh: {
      title: "签了国防协议，红线靠你自觉？",
      brief: "Anthropic 公布美国国防部原型协议，金额上限为 2 亿美元。",
      record: "2025 年 7 月 14 日，Anthropic 宣布获得美国国防部为期两年的原型开发协议，用于探索国家安全用途。2 亿美元是协议上限，不能当成已经支付的金额。",
      context: "2026 年 2 月，CEO Dario Amodei 公开反对美国国内大规模监控，并称当时的前沿模型不够可靠，无法用于全自主武器。协议本身不能证明 Claude 已用于这两种用途。",
      view: "你说有红线。谁有权查？谁能叫停？公众看不到具体部署，更有理由知道谁在独立监督、哪些用途被拒绝过、越界后怎么停用。",
    },
    en: {
      title: "On military use, are we supposed to take your word for it?",
      brief: "Anthropic announced a US defense prototype agreement with a $200 million ceiling.",
      record: "On July 14, 2025, Anthropic announced a two-year prototype agreement with the US Department of Defense to explore national security uses. The ceiling does not tell us how much was paid.",
      context: "In February 2026 CEO Dario Amodei opposed mass domestic surveillance and said frontier models were then too unreliable for fully autonomous weapons. The agreement alone does not establish that Claude was used for either purpose.",
      view: "You say there are red lines. Who gets to inspect the work? Who can stop it? If deployments are secret, publish the oversight process, aggregate refusals and explain who can pull the plug.",
    },
    sources: [
      { zh: "美国国防部协议公告", en: "Defense agreement announcement", url: "https://www.anthropic.com/news/anthropic-and-the-department-of-defense-to-advance-responsible-ai-in-defense-operations" },
      { zh: "Amodei 的声明", en: "Amodei’s statement", url: "https://www.anthropic.com/news/statement-department-of-war" },
    ],
  },
] as const;
