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
      setSection(key === "roast" || key === "wall" ? key : "live");
    }
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return section;
}

export function SectionNav() {
  const section = useSection();
  const home = usePathname() === "/";
  const { lang } = useLang();
  const copy = t(lang);
  return (
    <nav className="sections" aria-label={copy.siteName}>
      {[
        ["live", lang === "zh" ? "敲击现场" : "Live", "M13 2 4 14h7l-1 8 10-13h-8z"],
        ["roast", copy.tabRoast, "M9 18v-4l9 4V3L9 7H4v7h2l1 6h3M9 7v7M21 8v5"],
        ["wall", copy.tabWall, "M4 4h16v13H9l-5 4zM8 9h8M8 12h5"],
      ].map(([id, label, path]) => (
        <a key={id} href={"/#" + id} aria-current={home && section === id ? "page" : undefined}>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" fill={id === "live" ? "currentColor" : "none"}><path d={path}/></svg>
          {label}
        </a>
      ))}
    </nav>
  );
}

export function HomeTabs({ live, roast, wall }: Record<"live" | "roast" | "wall", ReactNode>) {
  const section = useSection();
  const zh = useLang().lang === "zh";
  return (
    <>
      <div hidden={section !== "live"}>{live}</div>
      <div hidden={section !== "roast"}>
        <header className="tool-index">
          <h1>{zh ? "吐槽台" : "Roast desk"}</h1>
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
        {roast}
      </div>
      <div hidden={section !== "wall"}>
        <h1 className="wall-title">{zh ? "吐槽墙" : "The wall"}</h1>
        {wall}
      </div>
    </>
  );
}
