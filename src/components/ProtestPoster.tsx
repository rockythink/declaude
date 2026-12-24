"use client";

import { ShareX } from "@/components/ShareX";
import { useEffect, useRef, useState } from "react";
import { downloadCanvas } from "@/lib/share-card";
import { useLang } from "./LangProvider";

type Signature = { username: string; reason: string };

async function loadArt(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

function drawPoster(canvas: HTMLCanvasElement, signatureData: Signature, heading: string, logo: HTMLImageElement, wordmark: HTMLImageElement, art: HTMLImageElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.fillStyle = "#faf8ef";
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.drawImage(logo, 60, 52, 94, 94);
  ctx.fillStyle = "#211f1c";
  ctx.drawImage(wordmark, 165, 61, 352, 72);
  ctx.font = "bold 28px monospace";
  ctx.textAlign = "right";
  ctx.fillText("#DeClaude", 1010, 108);
  ctx.fillRect(68, 184, 944, 3);
  ctx.globalCompositeOperation = "multiply";
  ctx.drawImage(art, 205, 212, 670, 670);
  ctx.globalCompositeOperation = "source-over";
  ctx.textAlign = "center";
  ctx.font = "800 68px system-ui";
  ctx.fillText(heading, 540, 990, 938);
  ctx.fillStyle = "#b03f22";
  const signature = signatureData.username ? "@" + signatureData.username : "#DeClaude";
  const size = Math.min(66, Math.floor(930 * 68 / ctx.measureText(signature).width));
  ctx.font = `700 ${size}px system-ui`;
  ctx.fillText(signature, 540, 1096, 938);
  ctx.fillStyle = "#211f1c";
  ctx.fillRect(68, 1170, 944, 3);
  ctx.font = "bold 29px monospace";
  ctx.textAlign = "left";
  ctx.fillText(signatureData.reason, 68, 1265, 690);
  ctx.textAlign = "right";
  ctx.fillText("declaude.wtf", 1010, 1265);
}

export function ProtestPoster({ reason }: { reason: string }) {
  const [username, setUsername] = useState("");
  const { lang, tr } = useLang();
  const zh = lang === "zh";
  const dialog = useRef<HTMLDialogElement>(null);
  const poster = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failed">("idle");

  useEffect(() => {
    if (state !== "loading") return;
    let cancelled = false;
    Promise.all([loadArt("/paint-mark.webp"), loadArt("/declaude.svg"), loadArt("/receipt.webp")])
      .then(([logo, wordmark, art]) => {
        if (cancelled || !poster.current) return;
        drawPoster(poster.current, { username, reason }, tr(zh ? "我选择暂停续费。" : "I QUIT CLAUDE."), logo, wordmark, art);
        setState("ready");
      })
      .catch(() => { if (!cancelled) setState("failed"); });
    return () => { cancelled = true; };
  }, [state, zh, username, reason, tr]);

  const title = tr(zh ? "制作抗议海报" : "Make a protest poster");
  return (
    <>
      <button id="poster" className="member-pass" type="button" aria-label={title} title={title} onClick={() => {
        setState("loading");
        dialog.current?.showModal();
      }}>
        <img src="/paint-mark.webp" alt="" width="23" height="23" />
        <b>{title}</b>
      </button>
      <dialog ref={dialog} className="poster-dialog" aria-labelledby="poster-title" onClose={() => setState("idle")}>
        <header>
          <strong id="poster-title">{title}</strong>
          <button type="button" aria-label={tr(zh ? "关闭" : "Close")} onClick={() => dialog.current?.close()}>×</button>
        </header>
        <input aria-label={tr(zh ? "署名" : "Signature")} placeholder={tr(zh ? "你的 X 用户名（可选）" : "X handle (optional)")} value={username} onChange={event => {
          setUsername(event.target.value.replace(/[^a-zA-Z0-9_]/g, "").slice(0, 15));
          setState("loading");
        }} />
        <canvas ref={poster} width="1080" height="1350" hidden={state !== "ready"} aria-label={`${username} · ${reason}`} />
        {state === "failed" ? (
          <button type="button" onClick={() => setState("loading")}>{tr(zh ? "图片加载失败，重试" : "Image unavailable. Retry")}</button>
        ) : (
          <button type="button" disabled={state !== "ready"} onClick={() => {
            if (poster.current) downloadCanvas(poster.current, `DeClaude-${username}.png`);
          }}>{tr(zh ? "下载签名海报" : "Download poster")} ↓</button>
        )}
        <ShareX card="poster" />
      </dialog>
    </>
  );
}
