"use client";

import { Header } from "@/components/header";
import { useLanguage } from "@/components/providers/language-provider";

export function HeroSection() {
  const { content, showEn, showTh } = useLanguage();

  return (
    <>
      <section className="hero-shell" id="top">
        <Header />
        <h1 className="hero-name">{content.heroName}</h1>
        <div className="hero-stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hero-portrait"
            src="/images/portrait.png"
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
      <section className="porcelain surface-intro">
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
