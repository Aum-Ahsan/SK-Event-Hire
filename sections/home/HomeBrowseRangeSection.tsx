import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeBrowseRangeSection() {
  return (
    <section className="home-section warm">
      <div className="home-heading">
        <div>
          <div className="eyebrow">{homeData.browseRange.kicker}</div>
          <h2>{homeData.browseRange.title}</h2>
          <p>{homeData.browseRange.subtitle}</p>
        </div>
        <a href={homeData.browseRange.linkHref}>{homeData.browseRange.linkText}</a>
      </div>
      <div className="category-photo-grid">
        {homeData.browseRange.categories.map((cat) => (
          <a href={cat.href} key={cat.name}>
            <img src={cat.image} alt={cat.name} />
            <span>
              {cat.name} <b>→</b>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
