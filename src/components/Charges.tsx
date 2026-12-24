import { ShareX } from "@/components/ShareX";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PaintedQuestions, PaintStroke } from "./PaintedQuestions";
import { usePaperMotion } from "./usePaperMotion";
import { issues } from "@/lib/boycott";
import { issuePath } from "@/lib/social-preview";
import { xIntent } from "@/lib/x-share";
import { useLang } from "./LangProvider";

// Short display titles keep the index scannable. The full questions travel with shares.
const headlines = {
  "refund-terms": ["封号你说了算，退款也是？", "You cut me off. You keep the money?"],
  quality: ["谁允许你替我调低推理强度？", "Who told you to turn reasoning down?"],
  "training-data": ["几百万本盗版书，问过作者吗？", "Millions of pirated books. Did you ask?"],
  retention: ["帮你训练，就得把对话留五年？", "Why keep my chats for five years?"],
  "training-exceptions": ["我都退出训练了，反馈还要用？", "I opted out. Why train on my feedback?"],
  "prepaid-credits": ["充值余额凭什么过期？", "Since when does my money expire?"],
  "regional-access": ["能不能用，还得看老板是谁？", "Why does it matter who owns my firm?"],
  competition: ["写个程序，还得怕抢你生意？", "Do I need your blessing to compete?"],
  routing: ["请求发错了，重跑算谁的？", "Your routing bug. Who pays for retries?"],
  defense: ["签了国防协议，红线靠你自觉？", "Military deals. Who checks the limits?"],
} satisfies Record<(typeof issues)[number]["id"], [string, string]>;

const followUps = {
  "refund-terms": ["我违反了哪一条？剩下的钱，怎么算的？", "Which rule did I break? Show me the math on my refund."],
  quality: ["你一键改回去就完了？我们重跑测试的时间，谁赔？", "You rolled it back. Who gives us back the night we spent retesting?"],
  "training-data": ["模型有成绩单，作者凭什么拿不到自己那本书的来源记录？", "You can publish a benchmark. Why can’t an author trace a single book?"],
  retention: ["我只想帮你修一次 bug，为什么这段对话要留五年？", "I offered one debugging session. Why hold on to it for five years?"],
  "training-exceptions": ["我点的是差评，怎么就成了给你送训练材料？", "I hit thumbs-down. When did that become a training donation?"],
  "prepaid-credits": ["项目延期了，你一行代码都没跑，凭什么把余额清零？", "The launch slipped. You ran nothing. Why does my balance vanish?"],
  "regional-access": ["签约前能不能把资格查清楚？别等团队搬进来才说不行。", "Can you check eligibility before we move an entire team over?"],
  competition: ["读论文、调脚本、做样本，到底哪一步算抢你生意？", "Reading papers, debugging scripts, making datasets. Where’s the line?"],
  routing: ["要是我白改了八遍提示词，就因为你发错了服务器，额度退不退？", "If I kept rewriting a prompt because of your bug, do I get my credits back?"],
  defense: ["你说有红线。谁有权查？越了线，谁敢叫停？", "You say there are red lines. Who can inspect the work and stop it?"],
} satisfies Record<(typeof issues)[number]["id"], [string, string]>;

// Scatter sheets around the reading area. Jitter stays bounded on narrow screens.
const positions = [[-12,-15,-11],[13,10,10],[9,-16,7],[-10,13,-7],[13,-6,13],
  [-14,4,6],[2,16,-9],[0,-12,-4],[9,13,4],[-6,-8,9]];

function scatter() {
  const sheets = positions.map(([x,y,angle]) => [
    x + Math.random()*5-2.5, y + Math.random()*6-3, angle + Math.random()*6-3,
  ]);
  for (let i = sheets.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [sheets[i], sheets[j]] = [sheets[j], sheets[i]];
  }
  return sheets;
}

export function Charges({ initialSpread = false }: { initialSpread?: boolean }) {
  const { lang, locale, tr } = useLang();
  const zh = lang === "zh";
  const [front, setFront] = useState(0);
  const [spread, setSpread] = useState(initialSpread);
  const [layout, setLayout] = useState(positions);
  const deck = useRef<HTMLDivElement>(null);
  const { prepare, events } = usePaperMotion(front, spread, pick);
  useEffect(() => { setLayout(scatter()); }, []);

  function pick(index: number, shuffled = false) {
    prepare(spread ? "stack" : shuffled ? "shuffle" : "turn", index < front ? -1 : 1);
    setFront((index + issues.length) % issues.length);
    if (spread) {
      setSpread(false);
      deck.current?.focus({ preventScroll: true });
    }
  }

  function shuffle() {
    setLayout(scatter());
    pick(front + 1 + Math.floor(Math.random() * (issues.length - 1)), true);
  }

  return (
    <section className="charges" aria-labelledby="charge-title">
      <header className="charge-cover">
        <img src="/paint-mark.webp" alt="" width="250" height="250" />
        <h1 id="charge-title">
          <em>
            {tr(zh ? "十问" : "Ten Questions")}
            {zh ? <PaintedQuestions traditional={locale === "zh-Hant"} /> : <PaintStroke />}
          </em>{" "}
          <span>{tr(zh ? "Anthropic" : "for Anthropic")}</span>
        </h1>
        <p>{zh ? <>{tr("订阅 Claude，扣款倒是痛快。")}<br />{tr("这十个问题，敢不敢也痛快点回答？")}</> : tr("You’re quick to charge us for Claude. How about some straight answers?")}</p>
        <div className="charge-actions">
          <a href="#join">{tr(zh ? "写我的抵制宣言" : "Write my protest")} ↓</a>
          <a className="file-entry" href={`/hypocrisy?lang=${locale}`}>{tr(zh ? "伪君子档案" : "The Hypocrisy Files")} ↗</a>
          <a href="#refund-game">{tr(zh ? "模拟退款" : "Refund game")} ↓</a>
        </div>
      </header>
      <div className="paper-desk" ref={deck} tabIndex={-1}
        onKeyDown={event => {
          if (spread || event.altKey || event.metaKey || event.ctrlKey) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            pick(front + (event.key === "ArrowLeft" ? -1 : 1));
          }
        }}>
        {/* Both layouts size the same grid cell. Only the visible list owns the motion ref. */}
        <div className="paper-stage">
          {[false, true].map(open => (
            <ol key={String(open)} className="issue-links" data-spread={open}
              inert={open !== spread} {...(open === spread ? events : {})}>
              {issues.map((issue, index) => {
                const item = { title: tr(issue[lang].title), brief: tr(issue[lang].brief) };
                const question = tr(followUps[issue.id][zh ? 0 : 1]);
                const path = issuePath(issue.id, locale);
                const [x, y, angle] = layout[index];
                const active = !open && index === front;
                const number = String(index + 1).padStart(2, "0");
                return (
                  <li key={issue.id} data-active={active} style={{
                    "--x": x, "--y": y, "--tilt": angle, "--layer": (index - front + issues.length) % issues.length,
                  } as CSSProperties}>
                    <div className="paper-heading">
                      <span>{zh ? `第 ${number} ${tr("问")}` : `Q. ${number}`}</span>
                      <span aria-hidden="true">#DeClaude</span>
                    </div>
                    <strong>{open ? tr(headlines[issue.id][zh ? 0 : 1]) : item.title}</strong>
                    {!open && <div className="charge-proof" inert={!active}>
                      <p>{item.brief}</p>
                      <blockquote>{question}</blockquote>
                      <div className="paper-tools">
                        <a href={path}>{tr(zh ? "看证据与评论" : "Evidence")} ↗</a>
                        <a href={`#join-${issue.id}`}>{tr(zh ? "用这条写宣言" : "Write a protest")} ↓</a>
                        <a className="charge-share" target="_blank" rel="noopener noreferrer"
                          title={tr(zh ? "分享到 X" : "Share on X")}
                          href={xIntent(`Anthropic, ${item.title}\n${question}`, `https://declaude.wtf${path}`)}
                          aria-label={`${tr(zh ? "分享到 X" : "Share on X")} · ${item.title}`}>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.9 2H22l-7.8 8.9L23.4 22h-7.2l-5.6-7.2L4.3 22H1.2l8-9.2L.5 2h7.4l5.1 6.6L18.9 2Zm-1.1 18h2L6.8 3.9H4.6Z"/>
                          </svg>
                        </a>
                      </div>
                    </div>}
                    {!active && <button className="pull-paper" tabIndex={open ? 0 : -1}
                      aria-label={item.title} onClick={() => pick(index)} />}
                  </li>
                );
              })}
            </ol>
          ))}
        </div>
        <div className="paper-controls" dir="ltr" data-spread={spread}>
          <button aria-label={tr(zh ? "上一问" : "Previous question")} onClick={() => pick(front - 1)}>←</button>
          <span aria-live="polite" aria-atomic="true">{String(front+1).padStart(2, "0")} / 10</span>
          <button aria-label={tr(zh ? "下一问" : "Next question")} onClick={() => pick(front + 1)}>→</button>
          <button onClick={shuffle}>{tr(zh ? "洗牌" : "Shuffle")}</button>
          {spread && <ShareX card="questions" />}
          <button aria-expanded={spread} onClick={() => {
            prepare(spread ? "stack" : "spread");
            setSpread(!spread);
          }}>
            <b aria-hidden={spread}>{tr(zh ? "摊开十问" : "See all ten")}</b>
            <b aria-hidden={!spread}>{tr(zh ? "收回纸堆" : "Stack cards")}</b>
          </button>
        </div>
      </div>
    </section>
  );
}
