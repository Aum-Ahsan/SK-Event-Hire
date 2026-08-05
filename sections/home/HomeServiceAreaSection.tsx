import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeServiceAreaSection() {
  return (
    <section className="service-area-home">
      <div className="service-area-image-wrapper">
        <img src={homeData.serviceArea.image} alt="Event hire delivery team in Melbourne" />
        <span className="image-pill-tag">{(homeData.serviceArea as any).imageTag || "Melbourne delivery & pickup"}</span>
      </div>
      <div>
        <div className="eyebrow">{homeData.serviceArea.kicker}</div>
        <h2>{homeData.serviceArea.title}</h2>
        <p>{homeData.serviceArea.description}</p>
        <div className="area-search">
          <input placeholder={homeData.serviceArea.placeholder} />
          <a href={homeData.serviceArea.buttonHref}>{homeData.serviceArea.buttonText}</a>
        </div>
        <small>{homeData.serviceArea.note}</small>
      </div>
    </section>
  );
}
