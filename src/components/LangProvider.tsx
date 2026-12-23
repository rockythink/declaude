"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { isLang, LANG_KEY, type Lang } from "@/lib/lang";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LangContext = createContext<LangContextValue>({
  lang: "zh",
  setLang: () => undefined,
});

export function LangProvider({ children, initialLang }: { children: ReactNode; initialLang: Lang }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    const explicit = new URLSearchParams(window.location.search).get("lang");
    const saved = window.localStorage.getItem(LANG_KEY);
    if (isLang(explicit)) {
      window.localStorage.setItem(LANG_KEY, explicit);
      setLangState(explicit);
    } else if (isLang(saved)) {
      setLangState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (window.localStorage.getItem(LANG_KEY) === lang) {
      document.cookie = `${LANG_KEY}=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`;
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang(next: Lang) {
        const url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", next);
          window.history.replaceState(window.history.state, "", url);
        }
        setLangState(next);
        window.localStorage.setItem(LANG_KEY, next);
      },
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
