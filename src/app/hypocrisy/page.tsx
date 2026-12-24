import { Deck } from "./Deck";
import { BrushGrain } from "@/components/PaintedQuestions";
import { issues, coverageUrl } from "@/lib/boycott";
import { getLocale } from "@/lib/locale-server";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { issuePath } from "@/lib/social-preview";
import { xIntent } from "@/lib/x-share";
import "./dossier.css";

const heading = { zh: "伪君子档案", en: "The Hypocrisy Files" };
const description = {
  zh: "拿 Anthropic 的规矩，问它自己。",
  en: "What happens when we hold Anthropic to the standards it sets for us?",
};

export async function generateMetadata() {
  const { tr, lang } = await getLocale();
  const title = `Anthropic · ${tr(heading[lang])}`;
  return pageMetadata({ path: "/hypocrisy", title, description, type: "article" });
}

const terms = "https://www.anthropic.com/legal/consumer-terms";
const files = [
  {
    id: "training-data", date: "2025-10-08", source: terms, ref: "§ 3",
    quote: "To infringe, misappropriate, or violate intellectual property or other legal rights",
    zh: [
      "版权红线，只画在用户这边？",
      "Anthropic 禁止用户侵犯知识产权。可在 Bartz 案中，法院认可了案涉训练的合理使用抗辩，却没认可它从盗版网站下载数百万本书的副本来建库。",
      "你要用户查清使用权，那就把自己的账也摊开。每本书从哪儿来，凭什么留，作者去哪儿查？",
    ],
    en: [
      "Does copyright stop at your library door?",
      "Anthropic prohibits copyright infringement. In Bartz, the court accepted fair use for the training at issue but rejected that defense for building a library of millions of pirated book copies.",
      "You expect us to check our rights. Tell authors where each copy came from, why you could keep it and how they can check.",
    ],
  },
  {
    id: "training-exceptions", date: "2025-10-08", source: terms, ref: "§§ 4–5",
    quote: "We appreciate feedback",
    zh: [
      "点个差评，就算给你送训练材料了？",
      "第 5 节说，评价回答会连同相关对话一起保存。第 4 节说，即使退出训练，反馈涉及的材料仍会用于训练。",
      "我点的是「你答错了」。谁允许你把「拿去训练」也绑在这个按钮上？给我一个只报错的选项。",
    ],
    en: [
      "When did a thumbs-down become a training contribution?",
      "Section 5 says rating an answer saves the conversation as feedback. Section 4 says material associated with feedback will be used for training even after opting out. It also lists a safety-review exception.",
      "I wanted to say you got the answer wrong. Why bundle that with handing over the conversation for training? Give me a report-only button.",
    ],
  },
  {
    id: "retention", date: "2025-08-28", quote: "You’re always in control of this setting",
    zh: [
      "选择权给我了，五年是谁选的？",
      "公告写明，Free、Pro 和 Max 用户若同意训练，新建或续聊的对话会保留五年，拒绝则为 30 天。用户可改设置，已删除对话不用于未来训练。",
      "我愿意帮你排错，也只愿意让你留一个月。用来做什么、能留多久，凭什么打包选？",
    ],
    en: [
      "I picked the setting. Who picked five years?",
      "For Free, Pro and Max, the announcement paired opting in with five-year retention for new or resumed chats and coding sessions. Declining kept the 30-day period. Users could change settings and exclude deleted chats from future training.",
      "I can agree to help debug one failure and want the record gone in a month. Why can’t I choose the purpose and the duration separately?",
    ],
  },
  {
    id: "quality", date: "2026-04-23", quote: "We never intentionally degrade our models",
    zh: [
      "模型没动，工具就没变？",
      "为减少等待，Claude Code 在 2026 年 3 月把两款模型的默认推理强度从高调到中，4 月改回。同月，压缩回复的提示词又影响了编程质量，四天后撤回。",
      "你重置了用量额度，谁能把我们重跑测试的时间也还回来？下次改默认值，先让我锁住项目配置。",
    ],
    en: [
      "Same model. Did I get the same tool?",
      "Claude Code lowered default reasoning effort for two models on March 4 to reduce delays, then reversed it on April 7. A separate brevity instruction hurt coding quality from April 16 to 20. Anthropic said the API was unaffected and announced a usage reset.",
      "I paid for Claude Code. The distinction between model and product matters, but I still had to rerun the tests. Let me pin the configuration before you change the defaults.",
    ],
  },
  {
    id: "routing", date: "2025-09-17", quote: "an extremely high bar",
    zh: [
      "标准这么高，出错还得靠我猜？",
      "2025 年 8 月 31 日，最严重的一小时里，16% 的 Sonnet 4 请求被发往错误类型的服务器。重试还可能再撞上。故障已修复，没有证据显示公司故意降质。",
      "你能查到哪一小时出了错，我却要一遍遍改提示词。给我一个查询入口，确认有问题就退额度。",
    ],
    en: [
      "If the bar is so high, why do users have to guess?",
      "Anthropic acknowledged missing its own standard. In the worst hour on August 31, 2025, 16% of Sonnet 4 requests were misrouted. Retries could hit the same server. The bug was fixed. The report does not establish deliberate degradation.",
      "Your engineers can identify the hour. I’m left rewriting prompts. Let paying customers check individual requests and automatically credit confirmed failures.",
    ],
  },
  {
    id: "defense", date: "2025-07-14", quote: "Our commitment to responsible AI deployment",
    zh: [
      "谁能替公众检查你画的军用红线？",
      "美国国防部原型协议上限 2 亿美元。CEO 后来公开反对美国国内大规模监控，也反对当时把前沿模型用于全自主武器。协议本身不能证明这两种用途已发生。",
      "敢说不，值得肯定。可守没守住红线，难道只能听你自己说？谁能独立审查，谁有权叫停？",
    ],
    en: [
      "Who can check your military red lines?",
      "Anthropic announced a two-year US defense prototype agreement with a $200 million ceiling, not a payout. In February 2026 its CEO opposed mass domestic surveillance and using then-current frontier models in fully autonomous weapons. The agreement does not prove either use.",
      "Publicly saying no matters. Who can independently review deployments, who can stop one and what records of refusals can the public see?",
    ],
  },
] satisfies Array<{
  id: typeof issues[number]["id"]; date: string; quote: string; source?: string; ref?: string;
  zh: [string, string, string]; en: [string, string, string];
}>;

export default async function Hypocrisy() {
  const { lang, locale, tr } = await getLocale();
  const zh = lang === "zh";
  const name = tr(heading[lang]);
  const entries = files.map((file, i) => {
    const issue = issues.find(entry => entry.id === file.id)!;
    const original = issue[lang];
    const [question, record, comment] = zh || locale === "en"
      ? file[lang].map(tr) : [original.title, original.brief, original.view].map(tr);
    const sources = file.id === "training-data" ? [{ zh: "The Verge", en: "The Verge", url: coverageUrl }] : issue.sources;
    return { ...file, sources, number: String(i + 1).padStart(2, "0"), question, record, comment };
  });
  return (
    <article className="dossier" id="files">
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}><BrushGrain scale={2.4} /></svg>
      <h1 id="files-title"><bdi>Anthropic</bdi> <em>{name}</em></h1>
      <Deck titles={entries.map(e => e.question)}>
        {entries.map(entry => (
          <section key={entry.id} id={entry.id}>
            <div className="file-sheet">
              <div className="file-art">
                <span aria-hidden="true" className="file-no" dir="ltr">{entry.number}</span>
                <div className="file-excerpt">
                  <div className="file-code" dir="ltr">№ {entry.number} <time>{entry.date}</time></div>
                  <blockquote lang="en" dir="ltr">“<mark>{entry.quote}</mark>”</blockquote>
                  <a href={entry.source ?? entry.sources[0].url} target="_blank" rel="noopener noreferrer">Anthropic {entry.ref} ↗</a>
                </div>
              </div>
              <div className="file-body">
                <h2>{zh && entry.question.includes("，") ? <>
                  {entry.question.split("，")[0]}，<br />{entry.question.slice(entry.question.indexOf("，") + 1)}
                </> : entry.question}</h2>
                <p>{entry.record}</p>
                <aside><strong>{tr(zh ? "本站质问" : "Our challenge")}</strong>{entry.comment}</aside>
                <div className="file-links">
                  {entry.sources.filter(source => source.url !== (entry.source ?? entry.sources[0].url)).map(source =>
                    <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{tr(source[lang])} ↗</a>)}
                  {!zh && locale !== "en" && <a href={`/hypocrisy?lang=en#${entry.id}`}>{tr("Original English")} ↗</a>}
                  <a href={issuePath(entry.id, locale)}>{tr(zh ? "看证据与评论" : "Evidence")} →</a>
                  <a href={xIntent(entry.question, absoluteUrl(`/hypocrisy#${entry.id}`, locale))} target="_blank" rel="noopener noreferrer">{tr(zh ? "分享到 X" : "Share on X")} ↗</a>
                </div>
              </div>
            </div>
          </section>
        ))}
      </Deck>
    </article>
  );
}
