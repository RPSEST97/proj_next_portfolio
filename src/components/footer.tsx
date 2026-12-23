"use client";

import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLanguage } from "@/components/providers/language-provider";

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {content.footer.rights} ·{" "}
          <a
            href="mailto:raphatsak13@gmail.com"
            className="hover:text-accent-text"
          >
            raphatsak13@gmail.com
          </a>
        </p>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
