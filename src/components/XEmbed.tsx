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
      script.onload = () => {
        const api = (window as Window & { twttr?: { widgets?: Widgets } }).twttr?.widgets;
        if (api?.createTweet) resolve(api);
        else reject();
      };
      script.onerror = () => reject();
      document.head.appendChild(script);
    });
    loading.catch(() => { loading = undefined; });
  }
  return loading;
}

// The only third-party script on this page loads after the reader opts in.
export function XEmbed({ id }: {id: string}) {
  const zh = useLang().lang === "zh";
  const target = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  async function show() {
    setState("loading");
    try {
      const widgets = await loadWidgets();
      if (!target.current) return;
      const result = await widgets.createTweet(id, target.current, {dnt:true, conversation:"none"});
      setState(result ? "ready" : "failed");
    } catch { setState("failed"); }
  }
  return <div>
    {state === "idle" && <button className="chip" type="button" onClick={show}>{zh ? "从 𝕏 加载原帖" : "Load post from 𝕏"}</button>}
    {state === "loading" && <small>{zh ? "正在连接 𝕏…" : "Connecting to 𝕏…"}</small>}
    {state === "failed" && <small>{zh ? "预览不可用，点击署名查看原帖。" : "Preview unavailable. Open the handle above."}</small>}
    <div ref={target} />
  </div>;
}
