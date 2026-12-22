import { BanCertificate } from "@/components/BanCertificate";
import { BadgeMaker } from "@/components/BadgeMaker";
import { BonkHero } from "@/components/BonkHero";
import { Charts } from "@/components/Charts";
import { DefectionPoll } from "@/components/DefectionPoll";
import { DoublespeakCards } from "@/components/DoublespeakCards";
import { Feed } from "@/components/Feed";
import { FlowComic } from "@/components/FlowComic";
import { HallOfShame } from "@/components/HallOfShame";
import { HeroBlock } from "@/components/HeroBlock";
import { HomeTabs } from "@/components/HomeTabs";
import { KpiStrip } from "@/components/KpiStrip";
import { RefundDodge } from "@/components/RefundDodge";
import { RiskScanner } from "@/components/RiskScanner";
import { RoastAmmo } from "@/components/RoastAmmo";
import { StatusPage } from "@/components/StatusPage";
import { VentGame } from "@/components/VentGame";
import { XWall } from "@/components/XWall";
import { getCurrentUser } from "@/lib/auth";
import { getBonkBoard } from "@/lib/bonk";
import { getPollBoard } from "@/lib/poll";
import { getStats, listPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await getCurrentUser();
  const [stats, posts, bonks, poll] = await Promise.all([
    getStats(),
    listPosts({ tag: null, sort: "newest", viewerId: user?.id ?? null }),
    getBonkBoard(),
    getPollBoard(),
  ]);

  return (
    <>
      <HeroBlock />
      <HomeTabs
        live={
          <>
            <BonkHero initial={bonks} />
            <RiskScanner />
            <KpiStrip initial={stats} />
            <StatusPage />
            <FlowComic />
            <Charts initial={stats} />
            <DefectionPoll initial={poll} />
            <XWall />
          </>
        }
        roast={
          <>
            <HallOfShame />
            <DoublespeakCards />
            <RefundDodge />
            <BanCertificate />
            <RoastAmmo />
            <BadgeMaker />
            <VentGame loggedIn={Boolean(user)} />
          </>
        }
        wall={<Feed loggedIn={Boolean(user)} initialPosts={posts} />}
      />
    </>
  );
}
