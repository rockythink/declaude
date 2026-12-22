"use client";

import { useState } from "react";
import { FAKE_SUPPORT_REPLY, nextOfficialese } from "@/lib/parody";

type Props = {
  stampMode: boolean;
  onToggleStamp: () => void;
};

export function ParodyDesk({ stampMode, onToggleStamp }: Props) {
  const [line, setLine] = useState(OFFICIAL_START);
  const [copied, setCopied] = useState(false);

  async function generate() {
    setLine(nextOfficialese(line));
    setCopied(false);
  }

  async function copyLine() {
    try {
      await navigator.clipboard.writeText(line);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="parody-desk">
      <div className="desk-head">
        <p className="desk-kicker">恶搞窗口 · 非官方</p>
        <h2>拒退官话</h2>
      </div>
      <blockquote>{line}</blockquote>
      <div className="desk-actions">
        <button type="button" className="btn" onClick={() => void generate()}>
          再生成一句官话
        </button>
        <button type="button" className="btn ghost" onClick={() => void copyLine()}>
          {copied ? "已复制，去墙上开喷" : "复制这句官话"}
        </button>
        <button type="button" className={stampMode ? "chip on" : "chip"} onClick={onToggleStamp}>
          {stampMode ? "已盖上仿客服敷衍章" : "给帖子盖仿客服敷衍章"}
        </button>
      </div>
      {stampMode ? <p className="fake-support">{FAKE_SUPPORT_REPLY}</p> : null}
    </section>
  );
}

const OFFICIAL_START =
  "Unable to issue a refund. 订阅费已收取，账号已封禁，剩余天数不予折算。";
