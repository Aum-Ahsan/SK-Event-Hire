import React from "react";
import packagesPageData from "@/data/pages/packages.json";

export function PackagesHeroSection() {
  return (
    <section className="package-hero">
      <img className="header-image-standard" src="/images/marquee-product.png" alt="Beautiful marquee event" />
      <div>
        <span>{packagesPageData.hero.kicker}</span>
        <h1>{packagesPageData.hero.title}</h1>
        <p>{packagesPageData.hero.subtitle}</p>

        <div>
          <a href="#packages">Explore packages</a>
          <a href="/request-quote">Build a custom package</a>
        </div>
      </div>
    </section>
  );
}
