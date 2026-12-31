import { getLocale } from "@/lib/locale-server";
import { languages } from "@/lib/lang";
import type { Metadata } from "next";
import { HammerCursor } from "@/components/HammerCursor";
import { JsonLd } from "@/components/JsonLd";
import { LangProvider } from "@/components/LangProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GITHUB_URL, SITE_NAME } from "@/lib/constants";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  SITE_ORIGIN,
  shareImage,
} from "@/lib/seo";
import "./globals.css";
import "./edition.css";
import "./campaign.css";
import "./charges.css";
import "./languages.css";
import "./stats.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, locale, tr } = await getLocale();
  const title = tr(HOME_TITLE[lang]);
  const description = tr(HOME_DESCRIPTION[lang]);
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
      locale: locale.replace("-", "_"),
      alternateLocale: lang === "zh" ? ["en_US"] : ["zh_CN"],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang, locale, messages, manual, tr } = await getLocale();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_ORIGIN,
            description: tr(HOME_DESCRIPTION[lang]),
            inLanguage: Object.keys(languages),
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_ORIGIN,
              logo: `${SITE_ORIGIN}/icon.png`,
              sameAs: [GITHUB_URL],
            },
          }}
        />
        <LangProvider locale={locale} messages={messages} manual={manual}>
          <div className="page">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </div>
          <HammerCursor />
        </LangProvider>
      </body>
    </html>
  );
}
