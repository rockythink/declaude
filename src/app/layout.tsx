import { headers } from "next/headers";
import type { Metadata } from "next";
import { HammerCursor } from "@/components/HammerCursor";
import { LangProvider } from "@/components/LangProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCurrentUser } from "@/lib/auth";
import { posterUrl } from "@/lib/social-preview";
import { SITE_NAME } from "@/lib/constants";
import "./globals.css";
import "./edition.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const request = await headers();
  const host = request.get("x-forwarded-host")?.split(",")[0].trim() || request.get("host");
  const protocol = request.get("x-forwarded-proto")?.split(",")[0].trim() === "http" ? "http" : "https";
  const origin = new URL(process.env.SITE_URL || `${protocol}://${host}`);
  const zh = request.get("x-declaude-lang") === "zh";
  const title = zh ? "DeClaude · 扣款成功，退款呢？" : "DeClaude · Paid. Now where’s my refund?";
  const description = zh ? "试试模拟退款，看看 Claude 用户的亲身经历，再读读 Anthropic 的政策与争议。独立讽刺与评论社区。"
    : "Try the parody refund desk, follow Claude users’ refund reports and read independent commentary on Anthropic.";
  const poster = {
    url: posterUrl(origin, zh ? "zh" : "en"),
    width: 1200,
    height: 600,
    alt: zh ? "DeClaude · 盖着 DENIED 印章的模拟小票" : "DeClaude · A mock receipt stamped DENIED",
  };
  return {
    metadataBase: origin,
    title,
    description,
    openGraph: { title, description, siteName: SITE_NAME, type: "website", images: [{ ...poster, type: "image/jpeg" }] },
    twitter: { card: "summary_large_image", title, description, images: [poster] },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [user, request] = await Promise.all([getCurrentUser(), headers()]);
  const lang = request.get("x-declaude-lang") === "zh" ? "zh" : "en";
  return (
    <html lang={lang}>
      <body>
        <LangProvider initialLang={lang}>
          <div className="page">
            <SiteHeader member={user && { username: user.username, joined: user.joined }} />
            <main>{children}</main>
            <SiteFooter />
          </div>
          <HammerCursor />
        </LangProvider>
      </body>
    </html>
  );
}
