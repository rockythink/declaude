import { headers } from "next/headers";
import type { Metadata } from "next";
import { HammerCursor } from "@/components/HammerCursor";
import { JsonLd } from "@/components/JsonLd";
import { SeoHead } from "@/components/SeoHead";
import { LangProvider } from "@/components/LangProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCurrentUser } from "@/lib/auth";
import { GITHUB_URL, SITE_NAME } from "@/lib/constants";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  SITE_ORIGIN,
  getRequestLang,
  shareImage,
} from "@/lib/seo";
import "./globals.css";
import "./edition.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLang();
  const title = HOME_TITLE[lang];
  const description = HOME_DESCRIPTION[lang];
  const image = shareImage(lang);
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: {
      default: title,
      template: `%s · ${SITE_NAME}`,
    },
    description,
    applicationName: SITE_NAME,
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      type: "website",
      locale: lang === "zh" ? "zh_CN" : "en_US",
      alternateLocale: lang === "zh" ? ["en_US"] : ["zh_CN"],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [user, request] = await Promise.all([getCurrentUser(), headers()]);
  const lang = request.get("x-declaude-lang") === "zh" ? "zh" : "en";
  return (
    <html lang={lang}>
      <body>
        <SeoHead />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_ORIGIN,
            description: HOME_DESCRIPTION[lang],
            inLanguage: ["zh", "en"],
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_ORIGIN,
              logo: `${SITE_ORIGIN}/icon.png`,
              sameAs: [GITHUB_URL],
            },
          }}
        />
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
