"use client";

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
  ["discussion", "X 现场", "On X"],
  ["charts", "社区图表", "Community charts"],
  ["numbers", "讽刺数据榜", "Satire in numbers"],
  ["comic", "四格漫画", "Comic"],
  ["poll", "替代工具投票", "Alternatives poll"],
] as const;

type Tool = (typeof toolsList)[number][0];

function useSection() {
  const [hash, setHash] = useState("");
  useEffect(() => {
    function update() {
      setHash(location.hash.slice(1));
    }
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const tool = toolsList.find(([id]) => hash === "roast/" + id || hash === id)?.[0];
  const section = tool || hash === "roast" ? "roast" : hash === "wall" || hash === "report" ? "wall" : "live";
  return { section, tool: tool ?? "game", hash };
}

type Props = {
  refunds: RefundCase[];
  poll: PollBoard;
  cards: ReactNode;
  wall: ReactNode;
  tools: Record<Tool, ReactNode>;
};

export function HomeTabs({ refunds, poll, cards, tools, wall }: Props) {
  const { section, tool, hash } = useSection();
  const zh = useLang().lang === "zh";
  const [visited, setVisited] = useState(new Set<string>());
  const active = section === "roast" ? tool : section;

  useEffect(() => {
    if (active !== "live") {
      setVisited((previous) => previous.has(active) ? previous : new Set(previous).add(active));
    }
    if (["join", "voices", "report", "refund-cases", "after-the-joke", "refund-game"].includes(hash)) {
      const target = document.getElementById(hash);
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
      <div hidden={section !== "live"}><HomeStories refunds={refunds} poll={section === "live" && <DefectionPoll initial={poll} home />}>{cards}</HomeStories></div>
      <div hidden={section !== "roast"}>
        <a className="return-to-story" href="#refund-game">{zh ? "← 返回模拟退款" : "← Back to the refund desk"}</a>
        <header className="tool-index">
          <h2>{zh ? "游乐场" : "Play"}</h2>
          <select
            aria-label={zh ? "选择玩法" : "Choose an activity"}
            value={tool}
            onChange={(event) => { location.hash = "roast/" + event.target.value; }}
          >
            {toolsList.map(([id, title, english]) => (
              <option key={id} value={id}>{zh ? title : english}</option>
            ))}
          </select>
          <a href={"#roast/" + next[0]}>{zh ? "下一个" : "Next"} →</a>
        </header>
        {toolsList.map(([id]) => {
          // Keep drafts when switching activities. Unmount timers and live dashboards.
          const keepDraft = id === "certificate" || id === "ammo" || id === "badges" || id === "chat";
          const keepMounted = id === "discussion" || (keepDraft && visited.has(id));
          if (active !== id && !keepMounted) return null;
          return <div key={id} hidden={active !== id}>{tools[id]}</div>;
        })}
      </div>
      <div hidden={section !== "wall"} id="report" tabIndex={-1}>
        <a className="return-to-story" href="#refund-cases">{zh ? "← 返回用户经历" : "← Back to user reports"}</a>
        <h2 className="wall-title">{zh ? "𝕏 精选" : "From X"}</h2>
        {wall}
      </div>
    </>
  );
}
