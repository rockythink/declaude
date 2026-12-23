import { headers } from "next/headers";
import { isRefundKind, isRefundStatus } from "@/lib/refund-ledger";
import { absoluteUrl, getRequestLang } from "@/lib/seo";

function canonicalPath(pathname: string, search: string) {
  if (pathname !== "/refunds") return pathname || "/";
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const page = Number(params.get("page"));
  const filtered = isRefundKind(params.get("kind")) || isRefundStatus(params.get("status"));
  if (!filtered && Number.isSafeInteger(page) && page > 1) return `/refunds?page=${page}`;
  return "/refunds";
}

export async function SeoHead() {
  const request = await headers();
  const lang = await getRequestLang();
  const path = canonicalPath(request.get("x-declaude-path") || "/", request.get("x-declaude-search") || "");
  const canonical = absoluteUrl(path, lang === "zh" ? "zh" : undefined);
  return (
    <>
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="en" href={absoluteUrl(path)} />
      <link rel="alternate" hrefLang="zh" href={absoluteUrl(path, "zh")} />
      <link rel="alternate" hrefLang="x-default" href={absoluteUrl(path)} />
      <meta property="og:url" content={canonical} />
    </>
  );
}
