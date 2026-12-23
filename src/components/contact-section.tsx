"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function ContactSection() {
  const { content } = useLanguage();
  const email = "raphatsak13@gmail.com";

  return (
    <section id="contact">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">
          {content.contact.title}
        </h2>
        <p className="mt-3 text-muted-foreground">{content.contact.intro}</p>

        <dl className="mt-8 space-y-4">
          <div>
            <dt className="text-sm text-muted-foreground">
              {content.contact.emailLabel}
            </dt>
            <dd className="mt-1">
              <a
                href={`mailto:${email}`}
                className="text-lg text-accent-text underline-offset-4 hover:underline"
              >
                {email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">
              {content.contact.locationLabel}
            </dt>
            <dd className="mt-1 text-lg">{content.contact.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
