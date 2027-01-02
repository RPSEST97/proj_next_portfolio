"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  const { content, cycleLocale, locale } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#process", label: content.processTitle },
    { href: "#work", label: content.workTitle },
    { href: "#about", label: content.aboutTitle },
    { href: "#experience", label: content.experienceTitle },
    { href: "#contact", label: content.contactTitle },
  ];

  return (
    <header className="relative z-20">
      <div className="header-bar flex items-center justify-between gap-2 py-5 text-[0.82rem] tracking-[0.04em] sm:gap-3">
        <div className="flex items-center gap-2 whitespace-nowrap sm:gap-4">
          <button
            type="button"
            className="rounded-full border border-current/70 px-2.5 py-1 text-[0.72rem] tracking-[0.06em] sm:px-3 sm:tracking-[0.14em]"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? content.close : content.menu}
          </button>
          <a href="#work">{content.workLink}</a>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap sm:gap-4">
          <button
            type="button"
            className="tracking-[0.04em]"
            aria-label={`Language, currently ${locale}`}
            onClick={cycleLocale}
          >
            {content.languageLabel}
          </button>
          <ThemeToggle />
          <a href="#contact">{content.contactLink}</a>
        </div>
      </div>
      {open ? (
        <nav
          id="site-menu"
          className="header-bar pb-4 text-sm"
          aria-label="Primary"
        >
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <a className="inline-block py-1" href={link.href} onClick={() => setOpen(false)}>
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
