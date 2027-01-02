"use client";

import { ProcessCorner, ProcessMedallion, ProcessOrnament } from "@/components/process-art";
import { useLanguage } from "@/components/providers/language-provider";

export function ProcessSection() {
  const { content, locale } = useLanguage();
  const titleLead = content.processTitle.slice(0, content.processTitle.length - content.processAccent.length).trim();
  const titleAccent = content.processAccent;

  return (
    <>
      <section className="process-section" id="process">
        <ProcessCorner corner="start" />
        <ProcessCorner corner="end" />
        <div className="process-inner">
          <div className="process-head">
            <h2 className="process-title">
              {titleLead}{locale === "en" ? " " : ""}<span className="process-title-accent">{titleAccent}</span>
            </h2>
            <ProcessOrnament />
          </div>
          <ol className="step-grid">
            {content.steps.map((step, index) => (
              <li key={step.number} className="step">
                <ProcessMedallion index={index} />
                <div className="step-body">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-detail">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="porcelain">
        <div className="site-shell py-14 text-center md:py-16">
          <h2 className="section-title">{content.researchLine}</h2>
          <p className="section-title">{content.researchLineEnd}</p>
          <p className="mt-3 text-sm text-[var(--muted)]">{content.researchSub}</p>
          <div className="skill-grid mt-8 text-left">
            {content.skills.map((skill) => (
              <article key={skill.label} className="skill-card">
                <p className="skill-label">{skill.label}</p>
                <h3 className="font-heading mt-3 text-2xl">{skill.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {skill.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
