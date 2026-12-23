import { en } from "./en";
import { th } from "./th";
import type { Locale, SiteContent } from "./types";

export const locales: Locale[] = ["en", "th"];

export const contentByLocale: Record<Locale, SiteContent> = {
  en,
  th,
};

export function getContent(locale: Locale): SiteContent {
  return contentByLocale[locale];
}

export type { Locale, SiteContent };
