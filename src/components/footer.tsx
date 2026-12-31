"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { ThemeToggle } from "@/components/theme-toggle";

export function Footer() {
  const { content, cycleLocale } = useLanguage();

  return (
    <footer className="navy-band">
      <div className="site-shell py-10">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <a href={`mailto:${content.email}`}>{content.footerWrite}</a>
          <p className="flex items-center gap-2">
            <button type="button" onClick={cycleLocale}>
              {content.languageLabel}
            </button>
            <span aria-hidden="true">·</span>
            <ThemeToggle variant="footer" />
          </p>
        </div>
        <p className="footer-name mt-8">
          {content.footerName.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <div className="mt-8 grid gap-6 text-sm sm:grid-cols-3">
          {content.footerColumns.map((column) => (
            <div key={column.title}>
              <p className="tracking-[0.16em] text-[#9eb0c8]">{column.title}</p>
              <ul className="mt-2 space-y-1">
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-[#9eb0c8]">{content.footerNote}</p>
      </div>
    </footer>
  );
}
