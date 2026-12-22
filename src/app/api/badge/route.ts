const BADGES = {
  "no-claude": { label: "no claude", color: "#D97757" },
  declaude: { label: "DeClaude", color: "#191918" },
  "no-refund": { label: "no refund", color: "#DC2626" },
  boycott: { label: "boycott anthropic", color: "#C4654A" },
} as const;

type BadgeType = keyof typeof BADGES;

function isBadgeType(value: string | null): value is BadgeType {
  return value === "no-claude" || value === "declaude" || value === "no-refund" || value === "boycott";
}

export function GET(request: Request) {
  const requested = new URL(request.url).searchParams.get("type");
  const type = requested === "unclaude" ? "declaude" : requested;
  if (!isBadgeType(type)) {
    return new Response("unknown badge", { status: 400 });
  }
  const badge = BADGES[type];
  const labelWidth = Math.max(78, badge.label.length * 7 + 16);
  const width = 62 + labelWidth;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="20" role="img" aria-label="${badge.label}">
  <rect width="62" height="20" fill="#191918"/>
  <rect x="62" width="${labelWidth}" height="20" fill="${badge.color}"/>
  <text x="31" y="14" fill="#FAF9F5" font-family="Verdana,DejaVu Sans,sans-serif" font-size="11" text-anchor="middle">DeClaude</text>
  <text x="${62 + labelWidth / 2}" y="14" fill="#FAF9F5" font-family="Verdana,DejaVu Sans,sans-serif" font-size="11" text-anchor="middle">${badge.label}</text>
</svg>`;
  return new Response(svg, {
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}
