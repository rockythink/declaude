import { BanCertificate } from "@/components/BanCertificate";
import { BadgeMaker } from "@/components/BadgeMaker";
import { BonkHero } from "@/components/BonkHero";
import { Charts } from "@/components/Charts";
import { DefectionPoll } from "@/components/DefectionPoll";
import { DoublespeakCards } from "@/components/DoublespeakCards";
import { FinChat } from "@/components/FinChat";
import { Feed } from "@/components/Feed";
import { FlowComic } from "@/components/FlowComic";
import { HallOfShame } from "@/components/HallOfShame";
import { HomeTabs } from "@/components/HomeTabs";
import { JsonLd } from "@/components/JsonLd";
import { KpiStrip } from "@/components/KpiStrip";
import { RoastAmmo } from "@/components/RoastAmmo";
import { StatusPage } from "@/components/StatusPage";
import { VentGame } from "@/components/VentGame";
import { XWall } from "@/components/XWall";
import { getCurrentUser } from "@/lib/auth";
import { getBonkBoard } from "@/lib/bonk";
import { getPollBoard } from "@/lib/poll";
import { getStats, listPosts } from "@/lib/posts";
import { listRefunds } from "@/lib/refunds";
import { FEATURED_POSTS } from "@/lib/x-posts";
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
  const user = await getCurrentUser();
  const lang = await getRequestLang();
  const [stats, posts, bonks, poll, refunds] = await Promise.all([
    getStats(),
    listPosts({ tag: null, sort: "newest", viewerId: user?.id ?? null }),
    getBonkBoard(),
    getPollBoard(),
    listRefunds({ limit: 2 }),
  ]);

  return (
    <>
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
            name: lang === "zh" ? "X 现场 · 个人陈述与评论" : "Public commentary on X",
            numberOfItems: FEATURED_POSTS.length,
            itemListElement: FEATURED_POSTS.map((post, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: post.url,
              name: `@${post.handle}`,
              description: post.quote,
            })),
          },
        }}
      />
      <HomeTabs
        refunds={refunds.slice(0, 2)}
        poll={poll}
        cards={<DoublespeakCards />}
        tools={{
          game: <VentGame loggedIn={Boolean(user)} />,
          chat: <FinChat />,
          desk: <BonkHero initial={bonks} />,
          certificate: <BanCertificate />,
          ammo: <RoastAmmo />,
          badges: <BadgeMaker />,
          status: <StatusPage />,
          scenes: <HallOfShame />,
          discussion: <XWall />,
          charts: <Charts initial={stats} />,
          numbers: <KpiStrip initial={stats} />,
          comic: <FlowComic />,
          poll: <DefectionPoll initial={poll} />,
        }}
        wall={<Feed loggedIn={Boolean(user)} initialPosts={posts} />}
      />
    </>
  );
}
