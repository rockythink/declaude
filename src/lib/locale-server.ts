import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { matchLocale, sourceLang, translator, type Messages } from "./lang";

export const getLocale = cache(async () => {
  const request = await headers();
  const locale = matchLocale(request.get("x-declaude-locale")) ?? "en";
  const lang = sourceLang(locale);
  const messages: Messages = locale === lang ? {} : (await import(`./locales/${locale}.json`)).default;
  return { locale, lang, messages, tr: translator(messages), manual: request.get("x-declaude-manual") === "1" };
});
