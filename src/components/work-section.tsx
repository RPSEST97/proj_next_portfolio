"use client";

import { useMemo, useState } from "react";
import { Carousel3D } from "@/components/carousel-3d/carousel-3d";
import { ProcessOrnament } from "@/components/process-art";
import { useLanguage } from "@/components/providers/language-provider";
import type { WorkFilter } from "@/content";

export function WorkSection() {
  const { content, showEn, showTh } = useLanguage();
  const [filter, setFilter] = useState<WorkFilter>("all");

  const items = useMemo(
    () =>
      content.projects
        .filter((project) => filter === "all" || project.filter === filter)
        .map(({ id, title, description, meta, href, image }) => ({
          id,
          title,
          subtitle: description,
          meta,
          href,
          image,
        })),
    [content.projects, filter],
  );

  return (
    <section className="work-section py-14 md:py-20" id="work">
      <div className="site-shell">
      <div className="work-head">
        <div>
          {showEn ? <h2 className="section-title work-heading">{content.workTitle}</h2> : null}
          {showTh ? (
            <p className={showEn ? "section-th" : "section-title thai"} lang="th">
              {content.workTh}
            </p>
          ) : null}
        </div>
        <ProcessOrnament />
        <div className="filter-row flex flex-wrap justify-center gap-x-6 gap-y-2">
          {content.filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              className="work-filter"
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      </div>
      <Carousel3D
        items={items}
        label={content.workTitle}
        stickyOffset={76}
        previousLabel="Previous project"
        nextLabel="Next project"
        emptyLabel="No projects in this category yet."
      />
    </section>
  );
}
