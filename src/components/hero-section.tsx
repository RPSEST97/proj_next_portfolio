"use client";

import { Header } from "@/components/header";
import { HeroPortrait } from "@/components/hero-portrait";
import { useLanguage } from "@/components/providers/language-provider";

export function HeroSection() {
  const { content, showEn, showTh } = useLanguage();

  return (
    <>
      <section className="hero-shell" id="top">
        <Header />
        <h1 className="hero-name">
          <span className="sr-only">{content.heroName}</span>
          {/* Bounds fit the ink of "RAPHATSAK" in Elsie Swash Caps, stretched 2x vertically. */}
          <svg viewBox="42 -1606 5484 1656" aria-hidden="true" focusable="false">
            <text x="0" y="0" fontSize="1000" transform="scale(1 2)" fill="currentColor">
              {content.heroName}
            </text>
          </svg>
        </h1>
        <div className="hero-stage">
          <HeroPortrait
            still={content.heroStill}
            video={content.heroVideo}
            alt="Raphatsak Sriwatanaworachai"
          />
          <p className="hero-line">{content.heroLine}</p>
        </div>
        <ol className="delivery-bar">
          {content.delivery.map((item, index) => (
            <li key={item}>
              <span className="delivery-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </section>
      <section className="porcelain">
        <div className="intro-copy">
          {showEn ? <p>{content.introEn}</p> : null}
          {showTh
            ? content.introTh.map((line) => (
                <p key={line} className="intro-th" lang="th">
                  {line}
                </p>
              ))
            : null}
        </div>
      </section>
    </>
  );
}
