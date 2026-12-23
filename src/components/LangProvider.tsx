"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { LANG_KEY, type Lang } from "@/lib/lang";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LangContext = createContext<LangContextValue>({
  lang: "zh",
  setLang: () => undefined,
});

export function LangProvider({ children, initialLang }: { children: ReactNode; initialLang: Lang }) {
  const lang = initialLang;
  useEffect(() => {
    document.cookie = `${LANG_KEY}=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }, [lang]);

  const value = useMemo<LangContextValue>(() => ({
    lang,
    setLang(next) {
      if (lang === next) return;
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      document.cookie = `${LANG_KEY}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
      // Refresh server-rendered content, metadata and the document language together.
      location.replace(url.href);
    },
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
