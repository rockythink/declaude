"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

function useSection() {
  const [section, setSection] = useState("live");
  useEffect(() => {
    function update() {
      const key = location.hash.slice(1);
      if (["live", "roast", "wall"].includes(key)) window.scrollTo(0, 0);
      setSection(key === "report" ? "wall" : key === "roast" || key === "wall" ? key : "live");
    }
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return section;
}

export function SectionNav() {
  const section = useSection();
  const pathname = usePathname();
  const home = pathname === "/";
  const { lang } = useLang();
  const copy = t(lang);
  const zh = lang === "zh";
  const items = [
    ["/#live", zh ? "首页" : "Home", home && section === "live"],
    ["/#wall", copy.tabWall, home && section === "wall"],
    ["/#roast", copy.tabRoast, home && section === "roast"],
    ["/refunds", zh ? "退款台账" : "Refunds", pathname.startsWith("/refunds")],
    ["/reading", zh ? "评论与资料" : "Reading", pathname === "/reading"],
  ] as const;
  return (
    <nav className="sections" aria-label={copy.siteName}>
      {items.map(([href, label, active]) => (
        <a key={href} href={href} aria-current={active ? "page" : undefined}>{label}</a>
      ))}
    </nav>
  );
}

export function HomeTabs({ live, roast, wall }: Record<"live" | "roast" | "wall", ReactNode>) {
  const section = useSection();
  const zh = useLang().lang === "zh";
  const [visited, setVisited] = useState({ roast: false, wall: false });
  useEffect(() => {
    if (section === "wall" || section === "roast") {
      setVisited((previous) => ({ ...previous, [section]: true }));
    }
  }, [section]);
  useEffect(() => {
    if (section === "wall" && location.hash === "#report") {
      document.getElementById("report")?.focus({ preventScroll: true });
      document.getElementById("report")?.scrollIntoView();
    }
  }, [section]);
  return (
    <>
      <div hidden={section !== "live"}>{live}</div>
      <div hidden={section !== "roast"}>
        <header className="tool-index">
          <h1>{zh ? "游乐场" : "Play"}</h1>
          {[
            ["certificate", zh ? "封号证书" : "Certificate"],
            ["ammo", zh ? "吐槽文案" : "Rants"],
            ["badges", zh ? "开源徽章" : "Badges"],
            ["game", zh ? "追讨小游戏" : "Refund game"],
          ].map(([id, title]) => (
            <button type="button" key={id} onClick={() => {
              const tool = document.getElementById(id);
              tool?.focus({ preventScroll: true });
              tool?.scrollIntoView();
            }}>{title} ↓</button>
          ))}
        </header>
        {(visited.roast || section === "roast") && roast}
      </div>
      <div hidden={section !== "wall"} id="report" tabIndex={-1}>
        <h1 className="wall-title">{zh ? "吐槽墙" : "The wall"}</h1>
        {(visited.wall || section === "wall") && wall}
      </div>
    </>
  );
}
