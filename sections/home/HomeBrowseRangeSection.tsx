import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeBrowseRangeSection() {
  const categories = homeData.browseRange.categories || [];
  const row1 = categories.slice(0, 4);
  const row2 = categories.slice(4, 8);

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
      <div className="category-swipe-wrapper">
        <div className="category-photo-grid category-swipe-row">
          {row1.map((cat) => (
            <a href={cat.href} key={cat.name}>
              <img src={cat.image} alt={cat.name} />
              <span>
                {cat.name} <b>→</b>
              </span>
            </a>
          ))}
        </div>
        <div className="category-photo-grid category-swipe-row">
          {row2.map((cat) => (
            <a href={cat.href} key={cat.name}>
              <img src={cat.image} alt={cat.name} />
              <span>
                {cat.name} <b>→</b>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

