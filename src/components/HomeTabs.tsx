"use client";

import { ShareX } from "@/components/ShareX";
import { useEffect, useState, type ReactNode } from "react";
import type { PollBoard } from "@/lib/poll-shared";
import { DefectionPoll } from "./DefectionPoll";
import { HomeStories } from "./HomeStories";
import type { RefundCase } from "@/lib/refund-ledger";
import { useLang } from "./LangProvider";

const toolsList = [
  ["game", "追讨小游戏", "Refund game"],
  ["chat", "Fin 退款专员", "Chat with Fin"],
  ["desk", "客服窗口与风险检测", "Support desk & scanner"],
  ["certificate", "封号证书", "Certificate"],
  ["ammo", "吐槽文案", "Rants"],
  ["badges", "开源徽章", "Badges"],
  ["status", "服务状态", "Service status"],
  ["scenes", "名场面", "Hall of shame"],
  ["charts", "社区图表", "Community charts"],
  ["numbers", "讽刺数据榜", "Satire in numbers"],
  ["comic", "四格漫画", "Comic"],
  ["poll", "替代工具投票", "Alternatives poll"],
] as const;

type Tool = (typeof toolsList)[number][0];

function useSection(initial: string) {
  const [hash, setHash] = useState(initial);
  useEffect(() => {
    function update() {
      const next = location.hash.slice(1) || initial;
      if (["wall", "report", "discussion", "roast/discussion"].includes(next)) {
        location.replace("/wall" + location.search);
        return;
      }
      setHash(next);
    }
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, [initial]);
  const tool = hash === "risk" ? "desk" : toolsList.find(([id]) => hash === "roast/" + id || hash === id)?.[0];
  const section = tool || hash === "roast" ? "roast" : "live";
  return { section, tool: tool ?? "game", hash };
}

type Props = {
  initialHash: string;
  refunds: RefundCase[];
  poll: PollBoard;
  cards: ReactNode;
  voices: ReactNode;
  tools: Record<Tool, ReactNode>;
};

export function HomeTabs({ initialHash, refunds, poll, cards, tools, voices }: Props) {
  const { section, tool, hash } = useSection(initialHash);
  const { lang, tr } = useLang();
  const zh = lang === "zh";
  const [visited, setVisited] = useState(new Set<string>());
  const active = section === "roast" ? tool : section;

  useEffect(() => {
    if (active !== "live") {
      setVisited((previous) => previous.has(active) ? previous : new Set(previous).add(active));
    }
    if (["join", "voices", "risk", "poster", "letter", "translation", "picks", "alternatives", "refund-cases", "after-the-joke", "refund-game"].includes(hash)) {
      const target = document.getElementById(hash);
      if (target instanceof HTMLDetailsElement) target.open = true;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView();
    } else if (hash === "live" || active !== "live") {
      window.scrollTo(0, 0);
    }
  }, [active, hash]);

  const index = toolsList.findIndex(([id]) => id === tool);
  const next = toolsList[(index + 1) % toolsList.length];
  return (
    <>
      <div hidden={section !== "live"}>
        <HomeStories voices={voices} refunds={refunds} showAllQuestions={initialHash === "live"}
          poll={section === "live" && <DefectionPoll initial={poll} home />}>
          {cards}
        </HomeStories>
      </div>
      <div hidden={section !== "roast"}>
        <div className="module-actions">
          <a className="return-to-story" href="#refund-game">{tr(zh ? "← 返回模拟退款" : "← Back to the refund desk")}</a>
          <ShareX card={tool} />
        </div>
        <header className="tool-index">
          <h2>{tr(zh ? "游乐场" : "Play")}</h2>
          <select
            aria-label={tr(zh ? "选择玩法" : "Choose an activity")}
            value={tool}
            onChange={(event) => { location.hash = "roast/" + event.target.value; }}
          >
            {toolsList.map(([id, title, english]) => (
              <option key={id} value={id}>{tr(zh ? title : english)}</option>
            ))}
          </select>
          <a href={"#roast/" + next[0]}>{tr(zh ? "下一个" : "Next")} →</a>
        </header>
        {toolsList.map(([id]) => {
          // Keep drafts when switching activities. Unmount timers and live dashboards.
          const keepDraft = id === "certificate" || id === "ammo" || id === "badges" || id === "chat";
          const keepMounted = keepDraft && visited.has(id);
          if (active !== id && !keepMounted) return null;
          return <div key={id} hidden={active !== id}>{tools[id]}</div>;
        })}
      </div>
    </>
  );
}
