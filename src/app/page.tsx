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
import { HOME_DESCRIPTION, HOME_TITLE, SITE_ORIGIN, absoluteUrl, getRequestLang, pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const lang = await getRequestLang();
  return pageMetadata({
    path: "/",
    title: HOME_TITLE[lang],
    description: HOME_DESCRIPTION,
    absoluteTitle: true,
  });
}

export default async function HomePage() {
  const lang = await getRequestLang();
  const [stats, bonks, poll, refunds] = await Promise.all([
    getStats(),
    getBonkBoard(),
    getPollBoard(),
    listRefunds({ limit: 2 }),
  ]);

  return (
    <>
      {/* Next 15 drops query parameters on root URLs. Keep these tags page-scoped. */}
      <link rel="canonical" href={absoluteUrl("/", lang)} />
      <link rel="alternate" hrefLang="en" href={absoluteUrl("/")} />
      <link rel="alternate" hrefLang="zh" href={absoluteUrl("/", "zh")} />
      <link rel="alternate" hrefLang="x-default" href={absoluteUrl("/")} />
      <meta property="og:url" content={absoluteUrl("/", lang)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: HOME_TITLE[lang],
          url: absoluteUrl("/", lang === "zh" ? "zh" : undefined),
          description: HOME_DESCRIPTION[lang],
          inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "DeClaude", url: SITE_ORIGIN },
          mainEntity: {
            "@type": "ItemList",
            name: lang === "zh" ? "Anthropic 与 Claude 罪状清单" : "The charges against Anthropic and Claude",
            numberOfItems: issues.length,
            itemListElement: issues.map((issue, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/reading?issue=${issue.id}`, lang),
              name: issue[lang].title,
              description: issue[lang].brief,
            })),
          },
        }}
      />
      <HomeTabs
        voices={<VoicePicks lang={lang} />}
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
