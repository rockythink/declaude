"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { shareUrl } from "@/lib/social-preview";
import { useSiteUrl } from "@/lib/use-site-url";
import { t } from "@/lib/copy";
import { downloadCanvas } from "@/lib/share-card";
import { useLang } from "./LangProvider";

const PLANS = [
  { id: "pro", zh: "Pro $20", en: "Pro $20" },
  { id: "max100", zh: "Max $100", en: "Max $100" },
  { id: "max200", zh: "Max $200", en: "Max $200" },
  { id: "api", zh: "API 充值", en: "API credit" },
] as const;

const CHARGES = {
  zh: [
    "亚洲 IP 呼吸罪",
    "正常写代码触发安全委员会警报",
    "登录设备超过 1 台",
    "未向 Claude 微笑",
    "批评视频观看时间过长",
    "退款请求本身构成风险",
    "所在时区不够对齐",
    "对话尚未开始即已结束",
  ],
  en: [
    "Breathing from an Asian IP",
    "Writing normal code tripped the safety board",
    "More than one logged-in device",
    "Failed to smile at Claude",
    "Watched a critical video for too long",
    "The refund request itself was a risk",
    "Timezone insufficiently aligned",
    "Conversation closed before it started",
  ],
} as const;

export function BanCertificate() {
  const siteUrl = useSiteUrl();
  const { lang } = useLang();
  const copy = t(lang);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [name, setName] = useState("banned-dev");
  const [usd, setUsd] = useState("250");
  const [plan, setPlan] = useState<(typeof PLANS)[number]["id"]>("max200");
  const [charge, setCharge] = useState<string>(CHARGES.zh[0]);
  const [custom, setCustom] = useState("");
  const [copied, setCopied] = useState(false);
  const serial = useMemo(() => `DeClaude-#${String(1000 + Math.floor(Math.random() * 9000))}`, []);

  const charges = CHARGES[lang];
  const chosen = custom.trim() || charge;
  const planLabel = PLANS.find((item) => item.id === plan)?.[lang] ?? plan;
  const text =
    lang === "zh"
      ? `${name} 获颁 Anthropic 封号结业证书。档位 ${planLabel}，被吞 $${usd || "0"}，罪名：${chosen}。NO REFUND · CASE CLOSED。#DeClaude ${shareUrl(siteUrl, lang)}`
      : `${name} earned an Anthropic ban certificate. Plan ${planLabel}, kept $${usd || "0"}, charge: ${chosen}. NO REFUND · CASE CLOSED. #DeClaude ${shareUrl(siteUrl, lang)}`;

  useEffect(() => {
    if (!(charges as readonly string[]).includes(charge) && !custom) setCharge(charges[0]);
  }, [lang, charge, charges, custom]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawCertificate(canvas, { name, usd, plan: planLabel, charge: chosen, serial, lang });
  }, [name, usd, planLabel, chosen, serial, lang]);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="certificate" tabIndex={-1} className="ban-cert" aria-label={copy.certTitle}>
      <div className="roast-head">
        <h2>{copy.certTitle}</h2>
        <p>{copy.certLead}</p>
      </div>
      <div className="cert-layout">
        <form className="cert-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            {copy.certName}
            <input value={name} maxLength={32} onChange={(event) => setName(event.target.value)} />
          </label>
          <label>
            {copy.certUsd}
            <input inputMode="decimal" value={usd} maxLength={8} onChange={(event) => setUsd(event.target.value.replace(/[^\d.]/g, ""))} />
          </label>
          <label>
            {copy.certPlan}
            <select value={plan} onChange={(event) => setPlan(event.target.value as typeof plan)}>
              {PLANS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {copy.certCharge}
            <select value={charge} onChange={(event) => setCharge(event.target.value)}>
              {charges.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            {copy.certCustom}
            <input value={custom} maxLength={40} onChange={(event) => setCustom(event.target.value)} />
          </label>
        </form>
        <canvas ref={canvasRef} className="cert-preview" width={1440} height={1800} />
      </div>
      <div className="composer-actions">
        <button
          type="button"
          className="btn"
          onClick={() => {
            const canvas = canvasRef.current;
            if (canvas) downloadCanvas(canvas, "DeClaude-ban-certificate.png");
          }}
        >
          {copy.certDownload}
        </button>
        <button type="button" className="btn ghost" onClick={() => void copyText()}>
          {copied ? copy.ammoCopied : copy.certCopy}
        </button>
        <a
          className="btn ghost"
          href={`https://x.com/intent/tweet?text=${encodeURIComponent(text)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {copy.certTweet}
        </a>
      </div>
    </section>
  );
}

function drawCertificate(
  canvas: HTMLCanvasElement,
  input: { name: string; usd: string; plan: string; charge: string; serial: string; lang: "zh" | "en" },
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(2, 2);
  const w = 720;
  const h = 900;
  ctx.fillStyle = "#FAF9F5";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#E8E4DC";
  ctx.lineWidth = 3;
  ctx.fillRect(28, 28, w - 56, h - 56);
  ctx.strokeRect(28, 28, w - 56, h - 56);

  ctx.fillStyle = "#D97757";
  ctx.font = "700 22px sans-serif";
  ctx.fillText(input.lang === "zh" ? "Anthropic 账单与安全办公室" : "Anthropic Billing & Safety Office", 56, 78);
  ctx.fillStyle = "#191918";
  ctx.font = "700 42px sans-serif";
  ctx.fillText(input.lang === "zh" ? "封号结业证书" : "Ban Certificate", 56, 136);
  ctx.font = "500 18px sans-serif";
  ctx.fillStyle = "#5c584f";
  ctx.fillText(input.serial, 56, 170);

  const rows = [
    [input.lang === "zh" ? "获证人" : "Issued to", input.name || "—"],
    [input.lang === "zh" ? "订阅档位" : "Plan", input.plan],
    [input.lang === "zh" ? "被吞金额" : "Amount kept", `$${input.usd || "0"}`],
    [input.lang === "zh" ? "封号罪名" : "Charge", input.charge],
    [input.lang === "zh" ? "退款结果" : "Refund", "$0.00"],
  ];
  rows.forEach((row, index) => {
    const y = 230 + index * 78;
    ctx.fillStyle = "#7a756c";
    ctx.font = "500 16px sans-serif";
    ctx.fillText(row[0], 56, y);
    ctx.fillStyle = "#191918";
    ctx.font = "700 26px sans-serif";
    wrap(ctx, row[1], 56, y + 34, w - 120);
  });

  ctx.save();
  ctx.translate(w - 210, 250);
  ctx.rotate(-0.35);
  ctx.strokeStyle = "#DC2626";
  ctx.lineWidth = 5;
  ctx.strokeRect(-120, -36, 250, 78);
  ctx.fillStyle = "#DC2626";
  ctx.font = "800 22px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("NO REFUND", 5, -4);
  ctx.fillText("CASE CLOSED", 5, 24);
  ctx.restore();

  ctx.fillStyle = "#D97757";
  ctx.font = "700 16px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`${window.location.host}  ·  #DeClaude`, 56, h - 72);
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number) {
  if (ctx.measureText(text).width <= max) {
    ctx.fillText(text, x, y);
    return;
  }
  let line = "";
  let top = y;
  for (const char of text) {
    const next = line + char;
    if (ctx.measureText(next).width > max) {
      ctx.fillText(line, x, top);
      line = char;
      top += 30;
    } else {
      line = next;
    }
  }
  if (line) ctx.fillText(line, x, top);
}
