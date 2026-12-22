"use client";

import { useEffect, useState } from "react";
import { t } from "@/lib/copy";
import { FAKE_SUPPORT_REPLY, FAKE_SUPPORT_REPLY_EN, nextOfficialese, OFFICIALESE, OFFICIALESE_EN } from "@/lib/parody";
import { useLang } from "./LangProvider";

type Props = {
  stampMode: boolean;
  onToggleStamp: () => void;
};

export function ParodyDesk({ stampMode, onToggleStamp }: Props) {
  const { lang } = useLang();
  const copy = t(lang);
  const [line, setLine] = useState<string>(lang === "en" ? OFFICIALESE_EN[0] : OFFICIALESE[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLine(lang === "en" ? OFFICIALESE_EN[0] : OFFICIALESE[0]);
    setCopied(false);
  }, [lang]);

  async function generate() {
    setLine(nextOfficialese(line, lang));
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
        <p className="desk-kicker">{copy.deskKicker}</p>
        <h2>{copy.deskTitle}</h2>
      </div>
      <blockquote>{line}</blockquote>
      <div className="desk-actions">
        <button type="button" className="btn" onClick={() => void generate()}>
          {copy.deskNext}
        </button>
        <button type="button" className="btn ghost" onClick={() => void copyLine()}>
          {copied ? copy.deskCopied : copy.deskCopy}
        </button>
        <button type="button" className={stampMode ? "chip on" : "chip"} onClick={onToggleStamp}>
          {stampMode ? copy.deskStampOn : copy.deskStampOff}
        </button>
      </div>
      {stampMode ? <p className="fake-support">{lang === "en" ? FAKE_SUPPORT_REPLY_EN : FAKE_SUPPORT_REPLY}</p> : null}
    </section>
  );
}
