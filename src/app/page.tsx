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
import { AfterTheJoke, RefundStories } from "@/components/HomeStories";
import { KpiStrip } from "@/components/KpiStrip";
import { RefundSimulator } from "@/components/RefundSimulator";
import { RoastAmmo } from "@/components/RoastAmmo";
import { StatusPage } from "@/components/StatusPage";
import { VentGame } from "@/components/VentGame";
import { XWall } from "@/components/XWall";
import { getCurrentUser } from "@/lib/auth";
import { getBonkBoard } from "@/lib/bonk";
import { getPollBoard } from "@/lib/poll";
import { getStats, listPosts } from "@/lib/posts";
import { listRefunds } from "@/lib/refunds";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await getCurrentUser();
  const [stats, posts, bonks, poll, refunds] = await Promise.all([
    getStats(),
    listPosts({ tag: null, sort: "newest", viewerId: user?.id ?? null }),
    getBonkBoard(),
    getPollBoard(),
    listRefunds({ limit: 2 }),
  ]);

  return (
    <HomeTabs
      live={
        <>
          <RefundSimulator />
          <RefundStories refunds={refunds.slice(0, 2)} />
          <DoublespeakCards />
          <AfterTheJoke />
        </>
      }
      roast={
        <>
          <FinChat />
          <BonkHero initial={bonks} />
          <StatusPage />
          <HallOfShame />
          <BanCertificate />
          <RoastAmmo />
          <BadgeMaker />
          <VentGame loggedIn={Boolean(user)} />
          <XWall />
          <Charts initial={stats} />
          <KpiStrip initial={stats} />
          <FlowComic />
          <DefectionPoll initial={poll} />
        </>
      }
      wall={<Feed loggedIn={Boolean(user)} initialPosts={posts} />}
    />
  );
}
