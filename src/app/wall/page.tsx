import { postKey } from "@/lib/share-catalog";
import { FEATURED_POSTS } from "@/lib/x-posts";
import { getLocale } from "@/lib/locale-server";
import { t } from "@/lib/copy";
import { JsonLd } from "@/components/JsonLd";
import { XWall } from "@/components/XWall";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { wallPage, wallPath, type WallParams } from "@/lib/wall";

type Props = { searchParams: Promise<WallParams> };

export async function generateMetadata({ searchParams }: Props) {
  const params = await searchParams;
  const target = FEATURED_POSTS.find(post => postKey(post) === params.post);
  if (target) return pageMetadata({
    path: `/wall?post=${postKey(target)}`, title: `@${target.handle} · X`,
    description: { zh: target.takeaway, en: target.takeawayEn },
    poster: "voice-" + postKey(target), type: "article",
  });
  const { page, query, filter } = wallPage(params);
  const { locale, lang, tr } = await getLocale();
  const filtered = !!query || filter !== "all";
  return pageMetadata({
    poster: "wall",
    path: wallPath(filtered ? 1 : page),
    title: locale !== lang ? `${tr(t(lang).xTitle)} · ${page}` : { zh: `𝕏 精选 · 第 ${page} 页`, en: `Voices on X · Page ${page}` },
    description: {
      zh: "在 X 上公开分享的 Claude 封号、申诉和退款经历。按语言筛选或搜索原帖。",
      en: "First-person accounts of Claude bans, appeals and refunds on X. Search the original posts or filter by language.",
    },
    index: !filtered, follow: true,
  });
}

export default async function Wall({ searchParams }: Props) {
  const { locale } = await getLocale();
  const data = wallPage(await searchParams);
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "ItemList",
      url: absoluteUrl(wallPath(data.page), locale),
      numberOfItems: data.posts.length,
      itemListElement: data.posts.map((post, i) => ({
        "@type": "ListItem", position: i + 1, name: "@" + post.handle, url: post.url,
      })),
    }} />
    <XWall {...data} />
  </>;
}
