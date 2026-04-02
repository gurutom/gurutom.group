"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { translations, type Locale } from "@/data/translations";

interface I18nContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  locale: "es",
  setLocale: () => {},
  t: (key: string) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    const saved = localStorage.getItem("gurutom_lang") as Locale | null;
    const browserLang = navigator.language.slice(0, 2);
    const validLangs: Locale[] = ["es", "ru", "en"];
    const initial =
      saved && validLangs.includes(saved)
        ? saved
        : validLangs.includes(browserLang as Locale)
          ? (browserLang as Locale)
          : "es";
    setLocaleState(initial);
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("gurutom_lang", l);
    document.documentElement.lang = l;
  };

  const t = (key: string) => translations[locale]?.[key] ?? key;

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
