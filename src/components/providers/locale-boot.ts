import type { Locale } from "@/content/types";

/** A new key: an earlier build stored "en" under "portfolio-locale" for every visitor. */
export const LOCALE_STORAGE_KEY = "portfolio-language";

/** Saved choice first, then the browser's preferred language. Serialized inline, so keep it self-contained. */
export function detectLocale(key: string): Locale {
  try {
    const saved = window.localStorage.getItem(key);
    if (saved === "en" || saved === "th") return saved;
  } catch {}
  const preferred = (navigator.languages && navigator.languages[0]) || navigator.language || "";
  return /^th(-|_|$)/i.test(preferred) ? "th" : "en";
}

/** Sets <html lang> before paint and holds back the prerendered English until Thai is ready. */
export const localeBootScript = `(function(){var l=(${detectLocale.toString()})(${JSON.stringify(LOCALE_STORAGE_KEY)});var h=document.documentElement;h.lang=l;if(l!=="en"){h.setAttribute("data-locale-pending","");setTimeout(function(){h.removeAttribute("data-locale-pending")},2500)}})();`;
