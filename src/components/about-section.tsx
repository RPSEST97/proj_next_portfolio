"use client";

import { FramedPhoto } from "@/components/framed-photo";
import { useLanguage } from "@/components/providers/language-provider";

export function AboutSection() {
  const { content } = useLanguage();

  return (
    <>
      <section className="porcelain" id="about">
        <div className="site-shell about-grid py-14 md:py-20">
          <div className="about-copy">
          <h2 className="section-title">{content.aboutTitle}</h2>
          <p className="mt-4 text-xs tracking-[0.16em] text-[#2f5f9a] dark:text-[#b4cbe8]">
            {content.aboutMeta}
          </p>
          <p className="mt-5 text-sm leading-7 md:text-base">
            {content.aboutBio}
          </p>
          </div>
          <div className="about-photos">
            {content.aboutPhotos.map((photo) => (
              <FramedPhoto key={photo.src} photo={photo} />
            ))}
          </div>
        </div>
      </section>

      <section className="navy-band">
        <div className="site-shell py-14 text-center md:py-16">
          <div>
            {content.bangkokTitle.map((line) => (
                  <h2 key={line} className="section-title">
                    {line}
                  </h2>
                ))}
          </div>
        </div>
      </section>

      <section className="porcelain">
        <div className="site-shell py-14 md:py-16">
          <div>
            <p className="cover-label">
              {content.coversLabel}
          </p>
            <div className="mt-4 grid gap-x-10 md:grid-cols-2">
              {content.covers.map((item) => (
                <article key={item.title} className="cover-item">
                  <h3 className="font-heading text-2xl">{item.title}</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
