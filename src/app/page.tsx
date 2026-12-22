import { BonkHero } from "@/components/BonkHero";
import { Charts } from "@/components/Charts";
import { DoublespeakCards } from "@/components/DoublespeakCards";
import { Feed } from "@/components/Feed";
import { FlowComic } from "@/components/FlowComic";
import { HallOfShame } from "@/components/HallOfShame";
import { KpiStrip } from "@/components/KpiStrip";
import { RefundDodge } from "@/components/RefundDodge";
import { RiskScanner } from "@/components/RiskScanner";
import { RoastAmmo } from "@/components/RoastAmmo";
import { VentGame } from "@/components/VentGame";
import { XWall } from "@/components/XWall";
import { getCurrentUser } from "@/lib/auth";
import { getBonkBoard } from "@/lib/bonk";
import { getStats, listPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await getCurrentUser();
  const [stats, posts, bonks] = await Promise.all([
    getStats(),
    listPosts({ tag: null, sort: "newest", viewerId: user?.id ?? null }),
    getBonkBoard(),
  ]);

  return (
    <>
      <section className="hero">
        <h1>抵制 Anthropic</h1>
        <p className="hero-badge">封号不退钱 · #DeClaude</p>
      </section>
      <BonkHero initial={bonks} />
      <RiskScanner />
      <KpiStrip initial={stats} />
      <FlowComic />
      <Charts initial={stats} />
      <XWall />
      <HallOfShame />
      <DoublespeakCards />
      <RefundDodge />
      <RoastAmmo />
      <VentGame loggedIn={Boolean(user)} />
      <Feed loggedIn={Boolean(user)} initialPosts={posts} />
    </>
  );
}
