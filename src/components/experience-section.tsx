"use client";

import { useLanguage } from "@/components/providers/language-provider";
import type { TimelineItem } from "@/content/types";

function TimelineList({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="mt-6 space-y-6">
      {items.map((item) => (
        <li key={`${item.org}-${item.dates}`} className="grid gap-1 md:grid-cols-[12rem_1fr]">
          <p className="text-sm text-muted-foreground">{item.dates}</p>
          <div>
            <p className="font-medium">{item.title}</p>
            <p className="text-sm text-muted-foreground">
              {item.org}
              {item.place ? ` · ${item.place}` : ""}
            </p>
            {item.detail ? (
              <p className="mt-2 text-sm leading-6">{item.detail}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ExperienceSection() {
  const { content } = useLanguage();

  return (
    <section id="experience" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">
          {content.experience.title}
        </h2>

        <h3 className="mt-10 text-xl font-semibold">
          {content.experience.rolesTitle}
        </h3>
        <TimelineList items={content.experience.roles} />

        <h3 className="mt-12 text-xl font-semibold">
          {content.experience.educationTitle}
        </h3>
        <TimelineList items={content.experience.education} />
      </div>
    </section>
  );
}
