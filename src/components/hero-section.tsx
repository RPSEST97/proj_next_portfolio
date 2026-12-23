"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function HeroSection() {
  const { content } = useLanguage();

  return (
    <section id="top" className="border-b border-border">
      <div className="site-shell py-20 md:py-28">
        <div className="border-l-2 border-line pl-5 md:pl-8">
          <p className="mono-label">{content.hero.location}</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
            {content.hero.name}
          </h1>
          <p className="mt-4 text-xl tracking-tight md:text-2xl">
            {content.hero.headline}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            {content.hero.subhead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              {content.hero.workCta}
            </a>
            <a
              href="#contact"
              className="border border-border px-5 py-2.5 text-sm font-medium hover:border-accent-text hover:text-accent-text"
            >
              {content.hero.contactCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
