"use client";

import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import type { TimelineItem } from "@/content/types";

function TimelineList({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="mt-6 divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li
          key={`${item.org}-${item.dates}`}
          className="grid gap-2 py-5 md:grid-cols-[18rem_1fr]"
        >
          <p className="timeline-date text-sm text-muted-foreground md:whitespace-nowrap">
            {item.dates}
          </p>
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
      <div className="site-shell py-16 md:py-24">
        <SectionHeading index="04" title={content.experience.title} />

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
