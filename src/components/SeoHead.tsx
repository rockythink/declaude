import { headers } from "next/headers";
import { issues } from "@/lib/boycott";
import { isRefundKind, isRefundStatus } from "@/lib/refund-ledger";
import { absoluteUrl, getRequestLang } from "@/lib/seo";

function canonicalPath(pathname: string, search: string) {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  if (pathname === "/refunds") {
    const page = Number(params.get("page"));
    const filtered = isRefundKind(params.get("kind")) || isRefundStatus(params.get("status"));
    if (!filtered && Number.isSafeInteger(page) && page > 1) return `/refunds?page=${page}`;
    return "/refunds";
  }
  if (pathname === "/archive") {
    const page = Number(params.get("page"));
    if (Number.isSafeInteger(page) && page > 1) return `/archive?page=${page}`;
    return "/archive";
  }
  if (pathname === "/reading") {
    const issue = params.get("issue");
    if (issue && issues.some((item) => item.id === issue)) return `/reading?issue=${issue}`;
    return "/reading";
  }
  return pathname || "/";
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
