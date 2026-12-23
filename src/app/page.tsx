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
  );
}
