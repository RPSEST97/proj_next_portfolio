"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function LanguageToggle() {
  const { locale, setLocale, content } = useLanguage();

  return (
    <div
      className="inline-flex rounded-full border border-border p-0.5"
      role="group"
      aria-label={content.language.label}
    >
      <button
        type="button"
        className={`rounded-full px-2.5 py-1 text-sm ${
          locale === "en"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
      >
        {content.language.en}
      </button>
      <button
        type="button"
        className={`rounded-full px-2.5 py-1 text-sm ${
          locale === "th"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
        aria-pressed={locale === "th"}
        onClick={() => setLocale("th")}
      >
        {content.language.th}
      </button>
    </div>
  );
}
