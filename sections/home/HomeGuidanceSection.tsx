import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeGuidanceSection() {
  return (
    <section className="help-split">
      <div>
        <div className="eyebrow">{homeData.needGuidance.kicker}</div>
        <h2>{homeData.needGuidance.title}</h2>
        <p>{homeData.needGuidance.description}</p>
        <div className="guidance-points">
          {homeData.needGuidance.points.map((point) => (
            <span key={point}>
              <b>✓</b> {point}
            </span>
          ))}
        </div>
        <div className="guidance-actions">
          <a href={homeData.needGuidance.primaryCta.href}>{homeData.needGuidance.primaryCta.text}</a>
          <a href={homeData.needGuidance.secondaryCta.href}>{homeData.needGuidance.secondaryCta.text}</a>
        </div>
      </div>
      <img src={homeData.needGuidance.image} alt="SK Event Hire team helping a customer plan an event" />
    </section>
  );
}
