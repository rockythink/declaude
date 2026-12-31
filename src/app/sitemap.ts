import type { MetadataRoute } from "next";
import { issues } from "@/lib/boycott";
import { listPostSitemapEntries } from "@/lib/posts";
import { listRefundSitemapEntries } from "@/lib/refunds";
import { wallPages, wallPath } from "@/lib/wall";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const publicPaths = ["/", "/reading", "/hypocrisy", "/refunds", "/archive", "/rules", "/stats"] as const;

// Next.js resolveSitemap interpolates loc and hreflang hrefs into XML as-is.
// Query strings such as ?issue=refund-terms&lang=zh must escape & before that write.
function xmlEscape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function entries(path: string, lastModified?: Date): MetadataRoute.Sitemap {
  const languages = {
    en: xmlEscape(absoluteUrl(path)),
    zh: xmlEscape(absoluteUrl(path, "zh")),
  };
  return Object.values(languages).map(url => ({ url, lastModified, alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [refunds, posts] = await Promise.all([listRefundSitemapEntries(), listPostSitemapEntries()]);
  return [
    ...publicPaths.flatMap(path => entries(path)),
    ...Array.from({ length: wallPages }, (_, i) => wallPath(i + 1)).flatMap(path => entries(path)),
    ...issues.flatMap(issue => entries(`/reading?issue=${issue.id}`)),
    ...refunds.flatMap(row => entries(`/refunds/${row.id}`, asDate(row.updatedAt))),
    ...posts.flatMap(row => entries(`/p/${row.id}`, asDate(row.createdAt))),
  ];
}

function asDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}
