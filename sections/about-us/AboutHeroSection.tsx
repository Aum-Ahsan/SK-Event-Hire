import React from "react";
import aboutData from "@/data/pages/about.json";

export function AboutHeroSection() {
  const p = aboutData.about;
  return (
    <section className="image-hero">
      <img className="header-image-standard" src={p.image} alt={p.title} />
      <div>
        <div className="eyebrow">{p.eyebrow}</div>
        <h1>{p.title}</h1>
        <p>{p.text}</p>
        <div className="hero-actions">
          <a className="public-cta" href="/request-quote">
            Request a quote
          </a>
          <a className="outline-cta" href="/contact">
            Talk to the team
          </a>
        </div>
      </div>
    </section>
  );
}
