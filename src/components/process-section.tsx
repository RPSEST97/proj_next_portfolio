"use client";

import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";

export function ProcessSection() {
  const { content } = useLanguage();

  return (
    <section id="process" className="border-b border-border">
      <div className="site-shell py-16 md:py-24">
        <SectionHeading
          index="02"
          title={content.process.title}
          intro={content.process.intro}
        />

        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {content.process.steps.map((step, index) => (
            <li key={step.title} className="panel p-4">
              <p className="font-mono text-xs tracking-[0.18em] text-accent-text">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>

        <h3 className="mt-12 text-xl font-semibold">{content.process.skillsTitle}</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {content.process.skills.map((group) => (
            <div key={group.title} className="panel p-5">
              <h4 className="mono-label">{group.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-px w-3 shrink-0 bg-line" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
