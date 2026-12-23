"use client";

import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";

export function AboutSection() {
  const { content } = useLanguage();

  return (
    <section id="about" className="border-b border-border">
      <div className="site-shell py-16 md:py-24">
        <SectionHeading index="03" title={content.about.title} />
        <p className="mt-8 max-w-3xl leading-8">{content.about.bio}</p>

        <h3 className="mt-12 text-xl font-semibold">
          {content.about.timelineTitle}
        </h3>
        <ol className="mt-6 space-y-5">
          {content.about.timeline.map((item, index) => (
            <li key={item.label} className="grid gap-2 border-l border-line pl-4 md:grid-cols-[3rem_1fr]">
              <p className="font-mono text-xs tracking-[0.18em] text-accent-text">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
