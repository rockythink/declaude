import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { getPoster } from "./share-posters";
import { getRefund } from "./refunds";
import { getPost } from "./posts";
import { refundKinds, refundStatuses } from "./refund-ledger";

async function publicRecord(key: string) {
  const match = /^(refund|post)-([a-zA-Z0-9_-]{1,100})$/.exec(key);
  if (!match) return;
  const [, type, id] = match;
  const number = id.slice(-5).toUpperCase();
  if (type === "refund") {
    const data = await getRefund(id, null);
    if (!data) return;
    const { kind, latest, occurredOn } = data.refund;
    const status = refundStatuses[latest.status];
    return { number, label: "REFUND REPORT", detail: occurredOn,
      zh: refundKinds[kind].zh + " / " + status.zh, en: refundKinds[kind].en + " / " + status.en };
  }
  const post = await getPost(id, null);
  if (!post) return;
  const detail = new Date(post.createdAt).toISOString().slice(0, 10);
  return { number, detail, label: "ARCHIVE", zh: "旧帖存档 / " + number, en: "Past posts / " + number };
}

let display: Promise<Buffer> | undefined;
export async function moduleImage(_: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const match = /^(zh|en)-(.+)$/.exec(key);
  if (!match) return new Response(null, { status: 404 });
  const [, lang, id] = match;
  const card = getPoster(id) ?? await publicRecord(id);
  if (!card) return new Response(null, { status: 404 });
  const title = lang === "zh" ? card.zh : card.en;
  const dark = id.startsWith("file-");
  const ink = dark ? "#fff6dc" : "#211e1b";
  const red = dark ? "#ff5634" : "#c33017";
  const size = lang === "zh" ? (title.length > 20 ? 62 : 76) : (title.length > 62 ? 51 : title.length > 48 ? 59 : 74);
  const headline = dark && lang === "zh" && title.includes("，") ? title.replace("，", "，\n") : title;
  display ??= readFile(process.cwd() + "/src/fonts/DeClaudeDisplay.ttf");
  return new ImageResponse(
    <div style={{display:"flex", flexDirection:"column",justifyContent:"space-between",fontFamily:"Display", width:"100%", height:"100%",padding:"44px 58px",color:ink,background:dark ? "#201c1a" : "#f8f3e7"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"3px solid "+ink,paddingBottom:20}}>
        <div style={{display:"flex",fontSize:38,letterSpacing:-2}}><span style={{color:red}}>De</span>Claude</div>
        <span style={{fontSize:24,letterSpacing:3}}>{card.label}</span>
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",width:796,fontSize:size,lineHeight:1.19,letterSpacing:-2,whiteSpace:"pre-wrap"}}>{headline}</div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",width:236,height:226,transform:"rotate(-8deg)",border:"7px solid "+red,color:red,fontSize:card.number.length>3?54:card.number.length>2?86:145,letterSpacing:-5}}>{card.number}</div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:26,borderTop:"2px solid "+ink,paddingTop:18}}>
        <span style={{color:red}}>#DeClaude</span><span>{card.detail}</span><span>declaude.wtf</span>
      </div>
    </div>,
    { width:1200, height:600, fonts:[{name:"Display",data:await display,weight:800}],
      headers:{"Cache-Control":"public, max-age=3600, s-maxage=86400"} },
  );
}
