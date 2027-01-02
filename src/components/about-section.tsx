"use client";

import { useLanguage } from "@/components/providers/language-provider";

function Placeholder({ label }: { label: string }) {
  const { content, showTh } = useLanguage();

  return (
    <figure>
      <div className="placeholder-card">
        <div>
          <p>{content.replaceImage}</p>
          <p className="mt-1 text-sm">{label}</p>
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
  );
}

export function AboutSection() {
  const { content, showEn, showTh } = useLanguage();

  return (
    <>
      <section className="porcelain surface-about" id="about">
        <div className="site-shell py-14 text-center md:py-16">
          {showEn ? <h2 className="section-title">{content.aboutTitle}</h2> : null}
          {showTh ? (
            <p className={showEn ? "section-th" : "section-title thai"} lang="th">
              {content.aboutTh}
            </p>
          ) : null}
          <p className="mt-4 text-xs tracking-[0.16em] text-[#2f5f9a] dark:text-[#9eb6d8]">
            {content.aboutMeta}
          </p>
          {showEn ? (
            <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 md:text-base">
              {content.aboutEn}
            </p>
          ) : null}
          {showTh ? (
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 thai" lang="th">
              {content.aboutBioTh}
            </p>
          ) : null}
        </div>
      </section>

      <section className="navy-band">
        <div className="site-shell split-grid grid items-center gap-10 py-14 md:grid-cols-[1.3fr_0.7fr] md:py-16">
          <div>
            {showEn
              ? content.bangkokTitle.map((line) => (
                  <h2 key={line} className="section-title">
                    {line}
                  </h2>
                ))
              : null}
            {showTh ? (
              <p className="mt-4 thai" lang="th">
                {content.bangkokTh}
              </p>
            ) : null}
          </div>
          <Placeholder label={content.splitPlaceholder} />
        </div>
      </section>

      <section className="porcelain surface-covers">
        <div className="site-shell split-grid grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <p className="cover-label">
              {content.coversLabel}
              {showTh ? (
                <>
                  {" · "}
                  <span lang="th">{content.coversLabelTh}</span>
                </>
              ) : null}
            </p>
            <div className="mt-4">
              {content.covers.map((item) => (
                <article key={item.title} className="cover-item">
                  <h3 className="font-heading text-2xl">{item.title}</h3>
                  {showEn ? (
                    <p className="mt-1 text-sm text-[var(--muted)]">{item.detail}</p>
                  ) : null}
                  {showTh ? (
                    <p className="mt-1 text-sm thai" lang="th">
                      {item.th}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
          <Placeholder label={content.coveragePlaceholder} />
        </div>
      </section>
    </>
  );
}
