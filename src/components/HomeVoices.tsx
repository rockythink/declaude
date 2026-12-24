import { ShareX } from "@/components/ShareX";
import { useLang } from "./LangProvider";

export function RefundLetter() {
  const { lang, tr } = useLang();
  const zh = lang === "zh";
  return (
    <details id="letter" className="refund-letter">
      <summary>{tr(zh ? "客服只回了模板？试着追问这三件事" : "Got a canned reply? Ask these three questions")}</summary>
      <p>{tr(zh ? "可以把下面这段发给客服。订单号只在私密工单里提供。" : "Try this follow-up. Share your order ID only in a private support ticket.")}</p>
      <p lang="en">Could you confirm whether my access is suspended or terminated, and which terms apply? How did you calculate the refund for the unused period? If I disagree, how can I request a human review?</p>
      {zh && <p>我的账号是被暂停还是终止？依据哪一条款？未使用时段的退款金额怎么算？如果有异议，怎样申请人工复核？</p>}
      <ShareX card="letter" />
    </details>
  );
}
