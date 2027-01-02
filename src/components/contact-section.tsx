"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function ContactSection() {
  const { content, showEn, showTh } = useLanguage();

  return (
    <section className="porcelain surface-contact" id="contact">
      <div className="site-shell split-grid grid items-center gap-10 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-16">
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
        <figure>
          <div className="placeholder-card">
            <div>
              <p>{content.replaceImage}</p>
              <p className="mt-1 text-sm">{content.contactPlaceholder}</p>
            </div>
          </div>
          <figcaption className="caption">
            {content.porcelainCaption}
            {showTh ? (
              <>
                {" · "}
                <span lang="th">{content.porcelainCaptionTh}</span>
              </>
            ) : null}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
