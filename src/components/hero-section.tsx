"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function HeroSection() {
  const { content } = useLanguage();

  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <p className="text-sm font-medium text-accent-text">{content.hero.location}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          {content.hero.name}
        </h1>
        <p className="mt-4 text-xl text-foreground md:text-2xl">
          {content.hero.headline}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          {content.hero.subhead}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#work"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            {content.hero.workCta}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:border-accent-text hover:text-accent-text"
          >
            {content.hero.contactCta}
          </a>
        </div>
      </div>
    </section>
  );
}
