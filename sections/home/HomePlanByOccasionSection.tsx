import React from "react";
import homeData from "@/data/pages/home.json";

export function HomePlanByOccasionSection() {
  return (
    <section className="home-section">
      <div className="home-heading">
        <div>
          <div className="eyebrow">{homeData.planByOccasion.kicker}</div>
          <h2>{homeData.planByOccasion.title}</h2>
          <p>{homeData.planByOccasion.subtitle}</p>
        </div>
        <a href={homeData.planByOccasion.linkHref}>{homeData.planByOccasion.linkText}</a>
      </div>
      <div className="occasion-grid">
        {homeData.planByOccasion.occasions.map((occ, i) => (
          <a className={i === 0 ? "occasion-main" : ""} href={occ.href} key={occ.name}>
            <img src={occ.image} alt={occ.name} />
            <div className="occasion-info">
              <b>{occ.name}</b>
              <small>{occ.subtitle}</small>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
