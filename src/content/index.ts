import { draft } from "./draft";
import { th } from "./th";
import type { DraftContent, Locale } from "./types";

export { draft };
export type { DraftContent, Locale, WorkFilter } from "./types";

export const contentByLocale: Record<Locale, DraftContent> = { en: draft, th };
