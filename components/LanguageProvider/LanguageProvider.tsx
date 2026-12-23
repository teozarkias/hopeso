"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_LANG, dictionaries, LANGS, type Dictionary, type Lang } from "@/lib/content";

const STORAGE_KEY = "hopeso-lang";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLang(value: string | null): value is Lang {
  return LANGS.some(function matches(code) {
    return code === value;
  });
}

/**
 * Holds the chosen language for the whole site.
 *
 * The server always renders Greek (the default). After hydration we read the
 * visitor's saved choice from localStorage. Starting from a fixed value on both
 * sides is what keeps hydration consistent; the cost is a brief swap for English
 * visitors on their first load. A route-based setup (/en) would avoid that swap
 * and is better for SEO, at the price of more routing code.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(function restoreSavedLanguage() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLang(saved)) setLangState(saved);
    } catch {
      // Storage can be blocked (private mode); the default language is fine.
    }
  }, []);

  useEffect(
    function syncDocumentLanguage() {
      // Keeps <html lang> truthful for screen readers and for CSS text-transform on Greek.
      document.documentElement.lang = lang;
    },
    [lang],
  );

  function setLang(next: Lang) {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore: the choice just will not persist.
    }
  }

  return <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLang must be used inside <LanguageProvider>");
  return context;
}
