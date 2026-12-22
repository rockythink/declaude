import type { Metadata } from "next";
import { FinChat } from "@/components/FinChat";
import { HammerCursor } from "@/components/HammerCursor";
import { LangProvider } from "@/components/LangProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCurrentUser } from "@/lib/auth";
import { DISCLAIMER, SITE_NAME } from "@/lib/constants";
import "./globals.css";
import "./edition.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: SITE_NAME,
  description: DISCLAIMER,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <html lang="zh-CN">
      <head>
        <meta property="og:title" content="抵制 Anthropic" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preload" href="/mascot/dario-idle.webp" as="image" type="image/webp" />
        <link rel="preload" href="/mascot/dario-bonked.webp" as="image" type="image/webp" />
      </head>
      <body>
        <LangProvider>
          <div className="page">
            <SiteHeader username={user?.username ?? null} />
            <main>{children}</main>
            <SiteFooter />
          </div>
          <HammerCursor />
          <FinChat />
        </LangProvider>
      </body>
    </html>
  );
}
