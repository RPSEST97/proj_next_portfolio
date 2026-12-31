"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { draft, type Locale } from "@/content";

const STORAGE_KEY = "portfolio-locale";

type LanguageContextValue = {
  locale: Locale;
  content: typeof draft;
  setLocale: (locale: Locale) => void;
  cycleLocale: () => void;
  showEn: boolean;
  showTh: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLocale(value: string | null): value is Locale {
  return value === "both" || value === "en" || value === "th";
}

const order: Locale[] = ["both", "en", "th"];

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("both");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) {
      setLocaleState(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "th" ? "th" : "en";
    document.title = "Raphatsak Sriwatanaworachai";
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const cycleLocale = useCallback(() => {
    setLocaleState((current) => {
      const index = order.indexOf(current);
      return order[(index + 1) % order.length];
    });
  }, []);

  const value = useMemo(
    () => ({
      locale,
      content: draft,
      setLocale,
      cycleLocale,
      showEn: locale !== "th",
      showTh: locale !== "en",
    }),
    [locale, setLocale, cycleLocale],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
