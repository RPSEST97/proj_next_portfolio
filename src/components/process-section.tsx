"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function ProcessSection() {
  const { content, showEn, showTh } = useLanguage();

  return (
    <>
      <section className="navy-band" id="process">
        <div className="site-shell py-12 md:py-16">
          {showEn ? <h2 className="section-title">{content.processTitle}</h2> : null}
          {showTh ? (
            <p className={showEn ? "section-th" : "section-title thai"} lang="th">
              {content.processTh}
            </p>
          ) : null}
          <ol className="step-grid">
            {content.steps.map((step, index) => (
              <li key={step.number} className="step">
                <div className="step-track">
                  <span className="step-node">{step.number}</span>
                  {index < content.steps.length - 1 ? (
                    <span className="step-connector" aria-hidden="true">
                      <svg viewBox="0 0 10 12" width="10" height="12">
                        <path
                          d="M1 1l7 5-7 5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </span>
                  ) : null}
                </div>
                <div className="step-body">
                  <h3 className="font-heading text-2xl">{step.title}</h3>
                  {showEn ? (
                    <p className="mt-2 text-sm text-[#d5deea]">{step.detail}</p>
                  ) : null}
                  {showTh ? (
                    <p className="mt-1 text-sm text-[#c5d0e0] thai" lang="th">
                      {step.th}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="porcelain">
        <div className="site-shell py-14 text-center md:py-16">
          {showEn ? (
            <>
              <h2 className="section-title">{content.researchLine}</h2>
              <p className="section-title">Engineering completes it.</p>
              <p className="mt-3 text-sm text-[var(--muted)]">{content.researchSub}</p>
            </>
          ) : null}
          {showTh ? (
            <p className="mt-3 thai" lang="th">
              {content.researchTh}
            </p>
          ) : null}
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
