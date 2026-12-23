"use client";

import { useRef, useState } from "react";
import { useLang } from "./LangProvider";

type Widgets = {
  createTweet: (id: string, target: HTMLElement, options: {dnt: boolean; conversation: string}) => Promise<HTMLElement | undefined>;
};

let loading: Promise<Widgets> | undefined;
function loadWidgets() {
  if (!loading) {
    loading = new Promise<Widgets>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://platform.x.com/widgets.js";
      script.async = true;
      const timeout = window.setTimeout(() => {
        script.remove();
        reject();
      }, 10000);
      script.onload = () => {
        clearTimeout(timeout);
        const api = (window as Window & { twttr?: { widgets?: Widgets } }).twttr?.widgets;
        if (api?.createTweet) resolve(api);
        else reject();
      };
      script.onerror = () => { clearTimeout(timeout); script.remove(); reject(); };
      document.head.appendChild(script);
    });
    loading.catch(() => { loading = undefined; });
  }
  return loading;
}

// The only third-party script on this page loads after the reader opts in.
export function XEmbed({ id }: {id: string}) {
  const { lang, tr } = useLang();
  const zh = lang === "zh";
  const target = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  async function show() {
    setState("loading");
    try {
      const widgets = await loadWidgets();
      if (!target.current) return;
      const timeout = AbortSignal.timeout(10000);
      const result = await Promise.race([
        widgets.createTweet(id, target.current, {dnt:true, conversation:"none"}),
        new Promise<undefined>(resolve => timeout.addEventListener("abort", () => resolve(undefined), {once:true})),
      ]);
      setState(result ? "ready" : "failed");
    } catch { setState("failed"); }
  }
  return <div>
    {state === "idle" && <button className="chip" type="button" onClick={show}>{tr(zh ? "从 𝕏 加载原帖" : "Load post from 𝕏")}</button>}
    {state === "loading" && <small>{tr(zh ? "正在连接 𝕏…" : "Connecting to 𝕏…")}</small>}
    {state === "failed" && <small>{tr(zh ? "预览不可用，点击署名查看原帖。" : "Preview unavailable. Open the handle above.")}</small>}
    <div ref={target} hidden={state === "failed"} />
  </div>;
}
