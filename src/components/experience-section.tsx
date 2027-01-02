"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function ExperienceSection() {
  const { content, showEn, showTh } = useLanguage();

  return (
    <>
      <section className="porcelain surface-pieces">
        <div className="site-shell py-14 md:py-16">
          {showEn ? <h2 className="section-title">{content.piecesTitle}</h2> : null}
          <p className="mt-3 text-sm text-[var(--muted)]">
            {showEn ? content.piecesSub : null}
            {showEn && showTh ? " · " : null}
            {showTh ? <span lang="th">{content.piecesTh}</span> : null}
          </p>
          <div className="detail-grid mt-8">
            {content.details.map((item) => (
              <article key={item.label} className="detail-card">
                <div className="mb-3 h-0.5 w-8 bg-[#2f5f9a]" />
                <p className="detail-label">{item.label}</p>
                <h3 className="font-heading mt-2 text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="porcelain surface-companies" id="companies">
        <div className="site-shell grid items-center gap-8 py-8 md:grid-cols-2">
          <div className="navy-block company-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={content.finemaLogo} alt="Finema" width={640} height={226} loading="lazy" />
          </div>
          <div>
            {content.finemaRole.map((line) => (
              <p key={line} className="font-heading text-2xl leading-tight">
                {line}
              </p>
            ))}
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              {content.finemaDetail}
            </p>
            {showTh ? (
              <p className="mt-2 text-sm thai" lang="th">
                {content.finemaPlace}
              </p>
            ) : null}
          </div>
        </div>
        <div className="site-shell grid items-center gap-8 py-8 md:grid-cols-2">
          <div>
            {content.houseRole.map((line) => (
              <p key={line} className="font-heading text-2xl leading-tight">
                {line}
              </p>
            ))}
            <p className="mt-3 text-sm text-[var(--muted)]">{content.houseDetail}</p>
            {showTh ? (
              <p className="mt-2 text-sm thai" lang="th">
                {content.housePlace}
              </p>
            ) : null}
          </div>
          <div className="navy-block company-block max-md:order-first">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={content.houseLogo} alt="House of Dev" width={625} height={102} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="porcelain surface-experience" id="experience">
        <div className="site-shell py-14 md:py-16">
          {showEn ? (
            <h2 className="section-title">{content.experienceTitle}</h2>
          ) : null}
          {showTh ? (
            <p className={showEn ? "section-th" : "section-title thai"} lang="th">
              {content.experienceTh}
            </p>
          ) : null}
          <div className="mt-8">
            {content.experience.map((row) => (
              <div key={row.name} className="experience-row">
                <h3 className="font-semibold">{row.name}</h3>
                <p className="text-sm leading-6 text-[var(--muted)]">{row.detail}</p>
                <p className="text-sm text-[#2f5f9a] dark:text-[#9eb6d8]">{row.years}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
