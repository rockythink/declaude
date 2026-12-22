export function downloadCanvas(canvas: HTMLCanvasElement, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function drawShareCard(input: {
  kicker: string;
  title: string;
  score: string;
  lines: string[];
  footer?: string;
}): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = "#FAF9F5";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#E8E4DC";
  ctx.lineWidth = 4;
  roundRect(ctx, 48, 48, 984, 1254, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#D97757";
  ctx.font = "700 36px sans-serif";
  ctx.fillText(input.kicker, 96, 150);

  ctx.fillStyle = "#191918";
  ctx.font = "700 64px sans-serif";
  wrapText(ctx, input.title, 96, 250, 880, 76);

  ctx.fillStyle = "#DC2626";
  ctx.font = "700 120px sans-serif";
  ctx.fillText(input.score, 96, 460);

  ctx.fillStyle = "#191918";
  ctx.font = "500 36px sans-serif";
  input.lines.slice(0, 8).forEach((line, index) => {
    ctx.fillText(line, 96, 560 + index * 64);
  });

  ctx.fillStyle = "#D97757";
  ctx.font = "700 32px sans-serif";
  ctx.fillText(input.footer ?? "抵制 Anthropic · 封号不退钱", 96, 1220);
  return canvas;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  let line = "";
  let top = y;
  for (const char of text) {
    const next = line + char;
    if (ctx.measureText(next).width > maxWidth) {
      ctx.fillText(line, x, top);
      line = char;
      top += lineHeight;
    } else {
      line = next;
    }
  }
  if (line) ctx.fillText(line, x, top);
}
