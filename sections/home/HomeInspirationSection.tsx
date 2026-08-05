import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeInspirationSection() {
  return (
    <section className="home-section warm">
      <div className="home-heading">
        <div>
          <div className="eyebrow">{homeData.realEventInspiration.kicker}</div>
          <h2>{homeData.realEventInspiration.title}</h2>
          <p>{homeData.realEventInspiration.subtitle}</p>
        </div>
        <a href={homeData.realEventInspiration.linkHref}>{homeData.realEventInspiration.linkText}</a>
      </div>
      <div className="inspiration-grid">
        {homeData.realEventInspiration.items.map((item, i) => (
          <a className={i === 0 ? "inspiration-main" : ""} href={item.href} key={item.title}>
            <img src={item.image} alt={item.title} />
            <span>{item.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
