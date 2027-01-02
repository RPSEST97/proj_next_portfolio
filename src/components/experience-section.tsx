"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function ExperienceSection() {
  const { content } = useLanguage();

  return (
    <>
      <section className="porcelain">
        <div className="site-shell py-14 md:py-16">
          <h2 className="section-title">{content.piecesTitle}</h2>
          <p className="mt-3 text-sm text-[var(--muted)]">
            {content.piecesSub}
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

      <section className="porcelain" id="companies">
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
          </div>
          <div className="navy-block company-block max-md:order-first">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={content.houseLogo} alt="House of Dev" width={625} height={102} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="porcelain" id="experience">
        <div className="site-shell py-14 md:py-16">
          <h2 className="section-title">{content.experienceTitle}</h2>
          <div className="mt-8">
            {content.experience.map((row) => (
              <div key={row.name} className="experience-row">
                <h3 className="font-semibold">{row.name}</h3>
                <p className="text-sm leading-6 text-[var(--muted)]">{row.detail}</p>
                <p className="text-sm text-[#2f5f9a] dark:text-[#b4cbe8]">{row.years}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
