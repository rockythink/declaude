"use client";

import { useState, type ReactNode } from "react";
import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

export function HomeTabs({ live, roast, wall }: { live: ReactNode; roast: ReactNode; wall: ReactNode }) {
  const { lang } = useLang();
  const copy = t(lang);
  const [tab, setTab] = useState<"live" | "roast" | "wall">("live");

  return (
    <>
      <div className="home-tabs" role="tablist" aria-label={copy.siteName}>
        {(
          [
            ["live", copy.tabLive],
            ["roast", copy.tabRoast],
            ["wall", copy.tabWall],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? "chip on" : "chip"}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div hidden={tab !== "live"}>{live}</div>
      <div hidden={tab !== "roast"}>{roast}</div>
      <div hidden={tab !== "wall"}>{wall}</div>
    </>
  );
}
