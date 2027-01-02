"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  const { content } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const links = [
    { href: "#process", label: content.processTitle },
    { href: "#work", label: content.workTitle },
    { href: "#about", label: content.aboutTitle },
    { href: "#experience", label: content.experienceTitle },
    { href: "#contact", label: content.contactTitle },
  ];

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const openMenu = () => {
    dialogRef.current?.showModal();
    dialogRef.current?.focus();
    setOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="header-bar">
        <a className="header-mark" href="#top">
          {content.heroName}
        </a>
        <nav className="header-nav" aria-label={content.navLabel}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <LanguageToggle />
          <button
            type="button"
            className="header-menu-btn"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={content.menu}
            onClick={openMenu}
          >
            <span className="header-burger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>
      <dialog
        id="site-menu"
        ref={dialogRef}
        className="menu-overlay"
        aria-label={content.menu}
        tabIndex={-1}
        onClose={() => setOpen(false)}
      >
        <div className="header-bar">
          <a className="header-mark" href="#top" onClick={closeMenu}>
            {content.heroName}
          </a>
          <button type="button" className="header-menu-btn" onClick={closeMenu} aria-label={content.close}>
            <span className="header-burger is-close" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
        <nav className="menu-nav" aria-label={content.navLabel}>
          <ul>
            {links.map((link, index) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  <span className="menu-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="menu-label">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
