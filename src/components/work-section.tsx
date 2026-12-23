"use client";

import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";

export function WorkSection() {
  const { content } = useLanguage();

  return (
    <section id="work" className="border-b border-border">
      <div className="site-shell py-16 md:py-24">
        <SectionHeading
          index="01"
          title={content.work.title}
          intro={content.work.intro}
        />

        <div className="mt-10 grid gap-5">
          {content.projects.map((project, index) => (
            <article key={project.id} className="panel relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-1 bg-line" />
              <div className="p-6 pl-7 md:p-8 md:pl-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="mono-label">{project.meta}</p>
                  <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{project.role}</p>
                <p className="mt-4 max-w-3xl leading-7">{project.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span className="mt-2 h-px w-4 shrink-0 bg-line" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <li
                      key={tool}
                      className="border border-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em]"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
                {project.links?.length ? (
                  <p className="mt-5 text-sm">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="font-mono text-accent-text underline-offset-4 hover:underline"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                      </a>
                    ))}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
