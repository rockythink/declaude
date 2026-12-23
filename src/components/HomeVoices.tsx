import { FEATURED_POSTS } from "@/lib/x-posts";
import { useLang } from "./LangProvider";

const voices = [
  {
    handle: "synthwavedd",
    zh: "从只能在 Slack 里用 Claude 的时候就开始用了。如今订阅了 Ultra，账号被封，却不知道原因。",
    en: "A subscriber since the Slack days, now on Ultra, says the account was banned without a clear reason.",
  },
  {
    handle: "larryhaonlp",
    zh: "付 100 美元升级 Claude Max，86 分钟后账号被永久封禁；2.5 小时后申诉被回复「This decision is final」。他说没有警告、没有指出违反哪条政策，也没有退款。",
    en: "Paid $100 to upgrade to Claude Max and was permanently banned 86 minutes later; 2.5 hours later the appeal came back “This decision is final.” He says there was no warning, no policy clause cited, and no refund.",
  },
  {
    handle: "ScarletKc",
    zh: "支付 100 美元订 Claude Max 5x，不久后访问被永久终止，未使用部分没有退还；能联系到的 AI 客服多次表示看不到账单和退款记录。",
    en: "Paid $100 for Claude Max 5x; access was permanently terminated shortly afterward and the unused portion was not returned. The AI support agent repeatedly said it could not see billing or refund records.",
  },
  {
    handle: "fang5683247",
    zh: "11 月 25 日通过 Google Play 花 20 美元订阅 Claude Pro，不到一小时被封。Google Play 和 Anthropic 都拒绝退款，封禁申诉被最终驳回；后来他向 Google 客服再次说明并要求人工复核，11 月 28 日退款成功。",
    en: "Paid $20 via Google Play for Claude Pro on Nov 25 and was banned in under an hour. Google Play and Anthropic both refused a refund, and the ban appeal was finally rejected. He then contacted Google Play support, asked for a human review, and says the refund succeeded on Nov 28.",
  },
  {
    handle: "bruc3van",
    zh: "Claude Code 被封后一星期，Apple Store 把 20 美元完整退回。",
    en: "A week after Claude Code was banned, the Apple Store refunded the full $20.",
  },
  {
    handle: "Jiao669",
    zh: "通过美区 Apple 内购、用 PayPal 付 121.99 美元订 Claude Max 月卡，用了十来天被封。向 Anthropic 申诉被拒，在苹果官网两次申请退款都被回复「不符合退款条件，此为最终处理结果」；随后他把证据整理后向 PayPal 提起「服务无法使用」争议，发帖时正在审查中。",
    en: "Paid 121.99 USD for a Claude Max monthly plan via US Apple in-app purchase through PayPal, and was banned after about ten days. The appeal to Anthropic was rejected, and two refund requests on Apple's site came back “does not meet refund conditions, final decision.” He then filed a PayPal dispute for service not usable, which was under review when he posted.",
  },
  {
    handle: "xinxuanx",
    zh: "10 月 30 日支付 20 美元，11 月 5 日账号被终止，只用了 6 天。Anthropic（11 月 5 日）和 Google Play（11 月 6 日）先后拒退；之后他按未使用的 25 天向银行发起争议，12 月 3 日 16.13 美元入账。",
    en: "Paid US$20 on Oct 30; the account was terminated on Nov 5 after 6 days of use. Anthropic (Nov 5) and Google Play (Nov 6) both refused a refund. He then disputed the unused 25 days with his bank, and says US$16.13 arrived on Dec 3.",
  },
  {
    handle: "JustLikeBit",
    zh: "封号后通过发卡行争议拿回了退款，几天后银行通知争议被反驳，账户被二次扣款，退款又被划走。",
    en: "After the ban, a dispute with the card issuer returned the money; days later the bank said the dispute was contested, and the account was charged again.",
  },
];

export function HomeVoices() {
  const { lang } = useLang();
  const zh = lang === "zh";
  return (
    <section className="home-voices">
      <header>
        <h2>{zh ? "扣款之后，发生了什么？" : "What happened after checkout?"}</h2>
        <a href="#roast/discussion">{zh ? "更多帖子" : "More posts"} ↗</a>
      </header>
      <p>{zh ? "摘编自 𝕏 用户自述，个案未经独立核实。点击署名看原帖。" : "Paraphrased from individual accounts on 𝕏, not independently verified. Open a handle for the original."}</p>
      <div>
        {voices.map((voice) => {
          const post = FEATURED_POSTS.find((item) => item.handle === voice.handle);
          return post && (
            <article key={post.url}>
              <p>{voice[lang]}</p>
              <a href={post.url} target="_blank" rel="noopener noreferrer">@{post.handle} ↗</a>
              <time dateTime={post.date}>{post.date}</time>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function RefundLetter() {
  const zh = useLang().lang === "zh";
  return (
    <details className="refund-letter">
      <summary>{zh ? "客服只回了模板？试着追问这三件事" : "Got a canned reply? Ask these three questions"}</summary>
      <p>{zh ? "可以把下面这段发给客服。订单号只在私密工单里提供。" : "Try this follow-up. Share your order ID only in a private support ticket."}</p>
      <p lang="en">Could you confirm whether my access is suspended or terminated, and which terms apply? How did you calculate the refund for the unused period? If I disagree, how can I request a human review?</p>
      {zh && <p>我的账号是被暂停还是终止？依据哪一条款？未使用时段的退款金额怎么算？如果有异议，怎样申请人工复核？</p>}
    </details>
  );
}
