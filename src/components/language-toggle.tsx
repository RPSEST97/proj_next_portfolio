"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function LanguageToggle() {
  const { locale, setLocale, content } = useLanguage();

  return (
    <div
      className="inline-flex border border-border"
      role="group"
      aria-label={content.language.label}
    >
      <button
        type="button"
        className={`px-2.5 py-1 font-mono text-xs tracking-[0.16em] ${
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
        className={`border-l border-border px-2.5 py-1 font-mono text-xs tracking-[0.16em] ${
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
