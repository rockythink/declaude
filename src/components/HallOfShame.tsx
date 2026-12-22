import { SHAME_CARDS } from "@/lib/roast";

export function HallOfShame() {
  return (
    <section className="hall-shame" aria-label="Anthropic 离谱名场面">
      <div className="roast-head">
        <h2>Anthropic 离谱名场面</h2>
        <p>只收录本页已核对的公开 X 帖，点卡片打开原帖。</p>
      </div>
      <div className="shame-grid">
        {SHAME_CARDS.map((card) => (
          <a key={card.url} className="shame-card" href={card.url} target="_blank" rel="noopener noreferrer">
            <span className="shame-mark" aria-hidden="true">
              {card.mark}
            </span>
            <b>@{card.handle}</b>
            <span>{card.line}</span>
            <em>打开原帖 ↗</em>
          </a>
        ))}
      </div>
    </section>
  );
}
