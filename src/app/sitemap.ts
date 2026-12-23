import type { MetadataRoute } from "next";
import { issues } from "@/lib/boycott";
import { listPostSitemapEntries } from "@/lib/posts";
import { listRefundSitemapEntries } from "@/lib/refunds";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const publicPaths = ["/", "/reading", "/refunds", "/archive", "/rules"] as const;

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

function entry(path: string, lastModified?: Date): MetadataRoute.Sitemap[number] {
  const url = absoluteUrl(path);
  return {
    url: xmlEscape(url),
    lastModified,
    alternates: {
      languages: {
        en: xmlEscape(url),
        zh: xmlEscape(absoluteUrl(path, "zh")),
      },
    },
  };
}

async function safeEntries<T>(load: () => Promise<T[]>): Promise<T[]> {
  try {
    return await load();
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [refunds, posts] = await Promise.all([
    safeEntries(listRefundSitemapEntries),
    safeEntries(listPostSitemapEntries),
  ]);

  return [
    ...publicPaths.map((path) => entry(path)),
    ...issues.map((issue) => entry(`/reading?issue=${issue.id}`)),
    ...refunds.map((row) => entry(`/refunds/${row.id}`, asDate(row.updatedAt))),
    ...posts.map((row) => entry(`/p/${row.id}`, asDate(row.createdAt))),
  ];
}

function asDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}
