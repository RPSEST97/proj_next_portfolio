"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function ContactSection() {
  const { content, showEn, showTh } = useLanguage();

  return (
    <section className="porcelain" id="contact">
      <div className="site-shell split-grid grid items-center gap-10 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-16">
        <div>
          {showEn ? <h2 className="section-title">{content.contactTitle}</h2> : null}
          {showTh ? (
            <p className={showEn ? "section-th" : "section-title thai"} lang="th">
              {content.contactTh}
            </p>
          ) : null}
          <p className="mt-4 text-[var(--muted)]">{content.contactLocation}</p>
          <p className="font-heading mt-2 text-2xl wrap-anywhere sm:text-3xl">
            <a href={`mailto:${content.email}`}>{content.email}</a>
          </p>
          {showEn ? <p className="mt-3 text-sm text-[var(--muted)]">{content.alias}</p> : null}
          {showTh ? (
            <p className="mt-2 text-sm thai" lang="th">
              {content.aliasTh}
            </p>
          ) : null}
        </div>
        <figure className="framed-photo contact-map">
          <iframe
            src={content.contactMap.embedUrl}
            title={content.contactMap.title}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <figcaption>{content.contactMap.label}</figcaption>
        </figure>
      </div>
    </section>
  );
}
