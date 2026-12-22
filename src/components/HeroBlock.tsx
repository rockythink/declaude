import { useLang } from "./LangProvider";

export function HeroBlock() {
  const zh = useLang().lang === "zh";
  return (
    <>
      <div className="issue"><b>#DeClaude</b>{zh ? "抵制 Anthropic · 非官方恶搞社区" : "Boycott Anthropic · Independent satire"}</div>
      <h1 className="headline">
        {zh ? "封我账号？" : "Banned?"}<br />
        <em>{zh ? "还我钱！" : "Refund me!"}
          <svg aria-hidden="true" viewBox="0 0 320 20" preserveAspectRatio="none">
            <path d="M0 17Q130 -8 320 6L290 9 304 12Q170 6 38 20L56 15Z" fill="currentColor"/>
          </svg>
        </em>
      </h1>
    </>
  );
}
