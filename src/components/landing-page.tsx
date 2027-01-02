"use client";

import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { ProcessSection } from "@/components/process-section";
import { WorkSection } from "@/components/work-section";
import { useLanguage } from "@/components/providers/language-provider";

export function LandingPage() {
  const { content } = useLanguage();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2"
      >
        {content.skipToContent}
      </a>
      <div className="page-backdrop" aria-hidden="true" />
      <Header />
      <main id="main">
        <HeroSection />
        <ProcessSection />
        <WorkSection />
        <AboutSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
