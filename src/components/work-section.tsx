"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";
import type { WorkFilter } from "@/content";

export function WorkSection() {
  const { content, showEn, showTh } = useLanguage();
  const [filter, setFilter] = useState<WorkFilter>("all");

  const projects = content.projects.filter(
    (project) => filter === "all" || project.filter === filter,
  );

  return (
    <section className="porcelain" id="work">
      <div className="site-shell py-14 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            {showEn ? <h2 className="section-title">{content.workTitle}</h2> : null}
            {showTh ? (
              <p className={showEn ? "section-th" : "section-title thai"} lang="th">
                {content.workTh}
              </p>
            ) : null}
          </div>
          <div className="filter-row flex flex-wrap gap-4">
            {content.filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                className={filter === item.id ? "underline" : undefined}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid mt-8">
          {projects.map((project) => (
            <article key={project.id} className="work-card">
              <div className={`work-face ${project.tone}`}>{project.title}</div>
              <div className="work-body">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                  <h3>{project.title}</h3>
                  <p className="text-[var(--muted)]">{project.meta}</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
