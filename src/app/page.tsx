import { homeCard, homeCards } from "@/lib/share-catalog";
import { BanCertificate } from "@/components/BanCertificate";
import { BadgeMaker } from "@/components/BadgeMaker";
import { BonkHero } from "@/components/BonkHero";
import { Charts } from "@/components/Charts";
import { DefectionPoll } from "@/components/DefectionPoll";
import { DoublespeakCards } from "@/components/DoublespeakCards";
import { FinChat } from "@/components/FinChat";
import { FlowComic } from "@/components/FlowComic";
import { HallOfShame } from "@/components/HallOfShame";
import { HomeTabs } from "@/components/HomeTabs";
import { JsonLd } from "@/components/JsonLd";
import { KpiStrip } from "@/components/KpiStrip";
import { RoastAmmo } from "@/components/RoastAmmo";
import { StatusPage } from "@/components/StatusPage";
import { VentGame } from "@/components/VentGame";
import { getBonkBoard } from "@/lib/bonk";
import { getPollBoard } from "@/lib/poll";
import { getStats } from "@/lib/posts";
import { listRefunds } from "@/lib/refunds";
import { VoicePicks } from "@/components/VoicePicks";
import { issues } from "@/lib/boycott";
import { getLocale } from "@/lib/locale-server";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_ORIGIN, absoluteUrl, pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ share?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const key = homeCard((await searchParams).share);
  if (key) {
    const [, zh, en] = homeCards[key];
    return pageMetadata({
      path: "/", title: { zh, en }, description: HOME_DESCRIPTION, poster: key, index: false,
    });
  }
  return pageMetadata({
    path: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    absoluteTitle: true,
    poster: "questions",
  });
}

export default async function HomePage({ searchParams }: Props) {
  const key = homeCard((await searchParams).share);
  const { lang, locale, tr } = await getLocale();
  const pagePath = key ? `/?share=${key}` : "/";
  const [stats, bonks, poll, refunds] = await Promise.all([
    getStats(),
    getBonkBoard(),
    getPollBoard(),
    listRefunds({ limit: 2 }),
  ]);

  return (
    <>
      {/* Next 15 drops query parameters on root URLs. Keep these tags page-scoped. */}
      <link rel="canonical" href={absoluteUrl(pagePath, locale)} />
      <link rel="alternate" hrefLang="en" href={absoluteUrl(pagePath)} />
      <link rel="alternate" hrefLang="zh" href={absoluteUrl(pagePath, "zh")} />
      <link rel="alternate" hrefLang="x-default" href={absoluteUrl(pagePath)} />
      <meta property="og:url" content={absoluteUrl(pagePath, locale)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: tr(HOME_TITLE[lang]),
          url: absoluteUrl(pagePath, locale),
          description: tr(HOME_DESCRIPTION[lang]),
          inLanguage: locale,
          isPartOf: { "@type": "WebSite", name: "DeClaude", url: SITE_ORIGIN },
          mainEntity: {
            "@type": "ItemList",
            name: tr(lang === "zh" ? "十问 Anthropic" : "Ten Questions for Anthropic"),
            numberOfItems: issues.length,
            itemListElement: issues.map((issue, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/reading?issue=${issue.id}`, locale),
              name: tr(issue[lang].title),
              description: tr(issue[lang].brief),
            })),
          },
        }}
      />
      <HomeTabs initialHash={key ? homeCards[key][0] : ""}
        voices={<VoicePicks lang={lang} tr={tr} />}
        refunds={refunds.slice(0, 2)}
        poll={poll}
        cards={<DoublespeakCards />}
        tools={{
          game: <VentGame />,
          chat: <FinChat />,
          desk: <BonkHero initial={bonks} />,
          certificate: <BanCertificate />,
          ammo: <RoastAmmo />,
          badges: <BadgeMaker />,
          status: <StatusPage />,
          scenes: <HallOfShame />,
          charts: <Charts initial={stats} />,
          numbers: <KpiStrip initial={stats} />,
          comic: <FlowComic />,
          poll: <DefectionPoll initial={poll} />,
        }}
      />
    </>
  );
}
