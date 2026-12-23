"use client";

import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";

export function ContactSection() {
  const { content } = useLanguage();
  const email = "raphatsak13@gmail.com";

  return (
    <section id="contact">
      <div className="site-shell py-16 md:py-24">
        <SectionHeading
          index="05"
          title={content.contact.title}
          intro={content.contact.intro}
        />

        <dl className="panel mt-8 grid gap-6 p-6 md:grid-cols-2 md:p-8">
          <div>
            <dt className="mono-label">{content.contact.emailLabel}</dt>
            <dd className="mt-2">
              <a
                href={`mailto:${email}`}
                className="text-lg text-accent-text underline-offset-4 hover:underline"
              >
                {email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="mono-label">{content.contact.locationLabel}</dt>
            <dd className="mt-2 text-lg">{content.contact.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
