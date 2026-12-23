"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function WorkSection() {
  const { content } = useLanguage();

  return (
    <section id="work" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">{content.work.title}</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{content.work.intro}</p>

        <div className="mt-10 grid gap-6">
          {content.projects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-border bg-card p-6 md:p-8"
            >
              <p className="text-sm text-accent-text">{project.meta}</p>
              <h3 className="mt-2 text-2xl font-semibold">{project.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{project.role}</p>
              <p className="mt-4 leading-7">{project.description}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-border px-3 py-1 text-xs"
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
                      className="text-accent-text underline-offset-4 hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                    </a>
                  ))}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
