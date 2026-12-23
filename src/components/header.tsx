"use client";

import { useState } from "react";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLanguage } from "@/components/providers/language-provider";

export function Header() {
  const { content } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#work", label: content.nav.work },
    { href: "#process", label: content.nav.process },
    { href: "#about", label: content.nav.about },
    { href: "#experience", label: content.nav.experience },
    { href: "#contact", label: content.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="h-px bg-line/70" />
      <div className="site-shell flex items-center justify-between gap-3 py-4 md:gap-4">
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap font-mono text-sm tracking-[0.04em] md:tracking-[0.08em]"
        >
          {content.hero.name}
        </a>

        <nav
          className="hidden items-center gap-6 text-sm md:flex"
          aria-label="Primary"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="border border-border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? content.menuClose : content.menuOpen}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-border px-6 py-4 md:hidden"
          aria-label="Primary"
        >
          <ul className="space-y-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-muted-foreground hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
