import React from "react";
import homeData from "@/data/pages/home.json";

export function HomePlanningTipsSection() {
  return (
    <section className="home-section articles">
      <div className="home-heading">
        <div>
          <div className="eyebrow">{homeData.planningTips.kicker}</div>
          <h2>{homeData.planningTips.title}</h2>
        </div>
        <a href={homeData.planningTips.linkHref}>{homeData.planningTips.linkText}</a>
      </div>
      <div>
        {homeData.planningTips.articles.map((art) => (
          <article key={art.title}>
            <img src={art.image} alt={art.title} />
            <small>{art.tag}</small>
            <h3>{art.title}</h3>
            <a href={art.linkHref}>{art.linkText}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
