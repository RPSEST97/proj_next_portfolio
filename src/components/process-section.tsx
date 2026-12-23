"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function ProcessSection() {
  const { content } = useLanguage();

  return (
    <section id="process" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">
          {content.process.title}
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          {content.process.intro}
        </p>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {content.process.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <p className="text-sm text-accent-text">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>

        <h3 className="mt-12 text-xl font-semibold">{content.process.skillsTitle}</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {content.process.skills.map((group) => (
            <div key={group.title}>
              <h4 className="font-medium">{group.title}</h4>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
