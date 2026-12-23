import { NextResponse, type NextRequest } from "next/server";
import { isLang, LANG_KEY } from "@/lib/lang";

export function middleware(request: NextRequest) {
  const explicit = request.nextUrl.searchParams.get("lang");
  const saved = request.cookies.get(LANG_KEY)?.value ?? null;
  const languages = (request.headers.get("accept-language") || "").toLowerCase().split(",")
    .map((item) => {
      const [tag, weight] = item.trim().split(/;\s*q=/);
      return { code: tag.split("-")[0], weight: Number(weight ?? 1) };
    })
    .filter(({ code, weight }) => isLang(code) && weight > 0)
    .sort((a, b) => b.weight - a.weight);
  const lang = isLang(explicit) ? explicit : isLang(saved) ? saved : languages[0]?.code ?? "en";
  const headers = new Headers(request.headers);
  headers.set("x-declaude-lang", lang);
  headers.set("x-declaude-path", request.nextUrl.pathname);
  headers.set("x-declaude-search", request.nextUrl.search);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/", "/archive", "/reading", "/refunds/:path*", "/p/:path*", "/rules", "/login", "/register"],
};
