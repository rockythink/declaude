import { postKey } from "@/lib/share-catalog";
import "server-only";
import { FEATURED_POSTS } from "./x-posts";

const pageSize = 12;
export const wallPages = Math.ceil(FEATURED_POSTS.length / pageSize);
export type WallParams = { page?: string; q?: string; filter?: string; post?: string };

export function wallPath(page: number) {
  return page > 1 ? `/wall?page=${page}` : "/wall";
}

export function wallPage(params: WallParams) {
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const filter = params.filter === "zh" || params.filter === "en" ? params.filter : "all";
  const needle = query.toLowerCase();
  const results = FEATURED_POSTS.filter(post => {
    const lang = /[\u3400-\u9fff]/.test(post.quote) ? "zh" : "en";
    if (filter !== "all" && lang !== filter) return false;
    return !needle || [post.name, post.handle, post.quote, post.takeaway, post.takeawayEn]
      .some(field => field.toLowerCase().includes(needle));
  });
  const pages = Math.max(1, Math.ceil(results.length / pageSize));
  const target = params.post ? results.findIndex(post => postKey(post) === params.post) : -1;
  const requested = target < 0 ? Number(params.page) : Math.floor(target / pageSize) + 1;
  const page = Number.isSafeInteger(requested) ? Math.max(1, Math.min(requested, pages)) : 1;
  const start = (page - 1) * pageSize;
  return {
    page, pages, query, filter, total: FEATURED_POSTS.length, matched: results.length,
    posts: results.slice(start, start + pageSize),
  };
}
