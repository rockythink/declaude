export const rulingUrl = "https://www.documentcloud.org/documents/25982181-authors-v-anthropic-ruling/";
export const coverageUrl = "https://www.theverge.com/news/692015/anthropic-wins-a-major-fair-use-victory-for-ai-but-its-still-in-trouble-for-stealing-books";

export const issues = [
  {
    id: "refund-terms",
    zh: {
      title: "同样是停用，退款结果为什么不同？",
      brief: "Anthropic 的消费者条款把终止原因和剩余订阅费挂钩。",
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
      { zh: "另一次故障 · 2025 年 9 月复盘", en: "Earlier incident · September 2025", url: "https://www.anthropic.com/research/a-postmortem-of-three-recent-issues" },
    ],
  },
  {
    id: "training-data",
    zh: {
      title: "训练用的书，从哪里来？",
      brief: "Bartz 案中，法院分别审查了模型训练和下载盗版书建库的行为。",
      record: "2025 年 6 月 23 日，美国加州北区联邦地区法院在 Bartz 案的裁定中记载，Anthropic 从盗版网站下载了数百万本书的副本，也购买并扫描了纸书。法院认可案涉训练用途的合理使用抗辩，但没有接受以未来可能训练为由、下载盗版副本建立永久书库的抗辩。",
      context: "Anthropic 主张合理使用，法院支持了其中一部分。案件随后达成和解，2026 年 7 月 20 日获法院最终批准。和解没有把所有 AI 训练定性为侵权。",
      view: "读者能看到模型成绩，作者却很难追溯自己的作品怎样进入书库。我们希望 Anthropic 按数据来源披露获取方式、授权依据和保留期限，让作者能查询具体作品并要求纠错。",
    },
    en: {
      title: "Where did the books come from?",
      brief: "In Bartz, the court considered training and the acquisition of pirated library copies separately.",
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
      brief: "在面向个人用户的公告里，允许训练和更长的留存期由同一个选择决定。",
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
] as const;
