import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeHeroSection() {
  return (
    <section className="home-hero">
      <div className="hero-bg-overlay" />
      <img className="hero-image-standard" src={homeData.hero.image} alt="Beautiful outdoor marquee event setup" />
      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <div className="eyebrow">{homeData.hero.kicker}</div>
          <h1>{homeData.hero.title}</h1>
          <p>{homeData.hero.subtitle}</p>
          <div className="hero-actions">
            <a className="public-cta" href={homeData.hero.primaryCta.href}>
              {homeData.hero.primaryCta.text}
            </a>
            <a className="hero-light" href={homeData.hero.secondaryCta.href}>
              {homeData.hero.secondaryCta.text}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

