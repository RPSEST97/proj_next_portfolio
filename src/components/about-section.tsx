"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function AboutSection() {
  const { content } = useLanguage();

  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">{content.about.title}</h2>
        <p className="mt-6 max-w-3xl leading-8">{content.about.bio}</p>

        <h3 className="mt-12 text-xl font-semibold">
          {content.about.timelineTitle}
        </h3>
        <ol className="mt-6 space-y-5">
          {content.about.timeline.map((item) => (
            <li key={item.label} className="border-l-2 border-accent-text pl-4">
              <p className="font-medium">{item.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
