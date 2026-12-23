"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { LANG_KEY, deviceLocale, sourceLang, translator, type Messages, type Locale, type Lang, type Translate } from "@/lib/lang";
import { t } from "@/lib/copy";

type LangContextValue = {
  lang: Lang;
  locale: Locale;
  manual: boolean;
  setLang: (locale: Locale | "auto") => void;
  tr: Translate;
  copy: ReturnType<typeof t>;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children, locale, manual, messages }: {
  children: ReactNode; locale: Locale; manual: boolean; messages: Messages;
}) {
  const lang = sourceLang(locale);
  useEffect(() => {
    if (manual) return;
    function sync() {
      const next = deviceLocale(navigator.languages.join(",") || navigator.language);
      if (next !== locale) location.reload();
    }
    window.addEventListener("languagechange", sync);
    return () => window.removeEventListener("languagechange", sync);
  }, [locale, manual]);

  const value = useMemo<LangContextValue>(() => {
    const tr = translator(messages);
    const copy = { ...t(lang) };
    for (const key of Object.keys(copy) as (keyof typeof copy)[]) copy[key] = tr(copy[key]);
    return {
      lang, locale, manual, tr, copy,
      setLang(next) {
        const url = new URL(location.href);
        if (next === "auto") {
          document.cookie = `${LANG_KEY}=; Path=/; Max-Age=0; SameSite=Lax`;
          url.searchParams.delete("lang");
        } else {
          document.cookie = `${LANG_KEY}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
          url.searchParams.set("lang", next);
        }
        location.replace(url.href);
      },
    };
  }, [lang, locale, manual, messages]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const context = useContext(LangContext);
  if (!context) throw new Error("Missing language provider");
  return context;
}
