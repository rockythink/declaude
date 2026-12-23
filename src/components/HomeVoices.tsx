import { FEATURED_POSTS } from "@/lib/x-posts";
import { useLang } from "./LangProvider";

const voices = [
  {
    handle: "synthwavedd",
    zh: "从只能在 Slack 里用 Claude 的时候就开始用了。如今订阅了 Ultra，账号被封，却不知道原因。",
    en: "A subscriber since the Slack days, now on Ultra, says the account was banned without a clear reason.",
  },
  {
    handle: "secfathy",
    zh: "付了 Ultra 的钱，申请 CVP 并获批。不到一小时，账号被永久停用，退款也被拒了。",
    en: "Fathy says he paid for Ultra and got CVP approval. Less than an hour later came a permanent ban, followed by a refund refusal.",
  },
  {
    handle: "DanielDumbrill",
    zh: "刚付钱就被取消订阅。除了没用完的订阅费，还有 200 美元的 API 余额，两笔都没退。",
    en: "Dumbrill says his subscription was cancelled just after payment. He reports that both the unused subscription and $200 in API credits went unrefunded.",
  },
  {
    handle: "larryhaonlp",
    zh: "付 100 美元升级 Claude Max，86 分钟后账号被永久封禁；2.5 小时后申诉被回复「This decision is final」。他说没有警告、没有指出违反哪条政策，也没有退款。",
    en: "Paid $100 to upgrade to Claude Max and was permanently banned 86 minutes later; 2.5 hours later the appeal came back “This decision is final.” He says there was no warning, no policy clause cited, and no refund.",
  },
  {
    handle: "Aasim65191354",
    zh: "11 月 17 日为 Claude Max 支付 ₹11,999（100 美元），40 分钟后被封且没给理由；Fin AI 拒绝退款并关闭工单。",
    en: "Paid ₹11,999 ($100) for Claude Max on Nov 17 and was banned in 40 minutes with no reason; Fin AI denied the refund and closed the ticket.",
  },
  {
    handle: "fang5683247",
    zh: "11 月 25 日通过 Google Play 花 20 美元订阅 Claude Pro，不到一小时被封。Google Play 和 Anthropic 都拒绝退款，封禁申诉被最终驳回；后来他向 Google 客服再次说明并要求人工复核，11 月 28 日退款成功。",
    en: "Paid $20 via Google Play for Claude Pro on Nov 25 and was banned in under an hour. Google Play and Anthropic both refused a refund, and the ban appeal was finally rejected. He then contacted Google Play support, asked for a human review, and says the refund succeeded on Nov 28.",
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
