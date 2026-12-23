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
