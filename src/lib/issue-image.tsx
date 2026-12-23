import { ImageResponse } from "next/og";
import { issues } from "@/lib/boycott";



// Use the shared English headline on the image. Localized text accompanies it in the card.
export async function issueImage(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = issues.findIndex(issue => issue.id === id);
  if (index < 0) return new Response(null, { status: 404 });
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#faf8ef", color: "#211f1c", width: "100%", height: "100%", padding: "52px 64px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "3px solid #211f1c", paddingBottom: 22, fontSize: 42, fontWeight: 700 }}>
        <span style={{color: "#bd301a"}}>#DeClaude</span><span>QUESTION {String(index+1).padStart(2,"0")} / 10</span>
      </div>
      <div style={{display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.04}}>{issues[index].en.title}</div>
      <div style={{display: "flex", justifyContent: "space-between", fontSize: 30, color: "#bd301a"}}>
        <span>ANTHROPIC, WE WANT ANSWERS.</span><span>declaude.wtf</span>
      </div>
    </div>, { width: 1200, height: 600 });
}
