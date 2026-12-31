import { NextResponse, type NextRequest } from "next/server";
import { deviceLocale, matchLocale, LANG_KEY, sourceLang } from "./lib/lang";

export function middleware(request: NextRequest) {
  const explicit = matchLocale(request.nextUrl.searchParams.get("lang"));
  const saved = matchLocale(request.cookies.get(LANG_KEY)?.value);
  const locale = explicit ?? saved ?? deviceLocale(request.headers.get("accept-language") ?? "");
  const headers = new Headers(request.headers);
  headers.set("x-declaude-locale", locale);
  headers.set("x-declaude-lang", sourceLang(locale));
  headers.set("x-declaude-manual", saved || explicit ? "1" : "0");
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Language", locale);
  return response;
}

export const config = {
  matcher: ["/", "/archive", "/wall", "/reading", "/hypocrisy", "/refunds/:path*", "/p/:path*", "/rules", "/stats", "/login", "/register"],
};
