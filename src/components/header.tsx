"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  const { content, cycleLocale, locale, showEn, showTh } = useLanguage();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const links = [
    { href: "#process", label: content.processTitle, th: content.processTh },
    { href: "#work", label: content.workTitle, th: content.workTh },
    { href: "#about", label: content.aboutTitle, th: content.aboutTh },
    { href: "#experience", label: content.experienceTitle, th: content.experienceTh },
    { href: "#contact", label: content.contactTitle, th: content.contactTh },
  ];

  // A modal <dialog> traps focus, handles Esc, and returns focus on close.
  const openMenu = () => {
    dialogRef.current?.showModal();
    dialogRef.current?.focus();
    setOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <header className="site-header">
      <div className="header-bar">
        <div className="header-group">
          <button
            type="button"
            className="header-btn"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={openMenu}
          >
            <svg className="header-icon" viewBox="0 0 16 12" width="14" height="11" aria-hidden="true">
              <path d="M0 1h16M0 6h11M0 11h16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {content.menu}
          </button>
          <a className="header-btn" href="#work">
            {content.workLink}
          </a>
        </div>
        <div className="header-group">
          <button
            type="button"
            className="header-btn"
            aria-label={`Language, currently ${locale}`}
            onClick={cycleLocale}
          >
            {content.languageLabel}
          </button>
          <ThemeToggle />
          <a className="header-btn header-btn-solid" href="#contact">
            {content.contactLink}
          </a>
        </div>
      </div>
      <dialog
        id="site-menu"
        ref={dialogRef}
        className="menu-overlay"
        aria-label="Menu"
        tabIndex={-1}
        onClose={() => setOpen(false)}
      >
        <div className="header-bar">
          <div className="header-group">
            <button type="button" className="header-btn" onClick={closeMenu}>
              <svg className="header-icon" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
                <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              {content.close}
            </button>
          </div>
        </div>
        <nav className="menu-nav" aria-label="Primary">
          <ul>
            {links.map((link, index) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  <span className="menu-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="menu-text">
                    {showEn ? <span className="menu-label">{link.label}</span> : null}
                    {showTh ? (
                      <span className={showEn ? "menu-th thai" : "menu-label thai"} lang="th">
                        {link.th}
                      </span>
                    ) : null}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
