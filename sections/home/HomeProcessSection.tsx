import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeProcessSection() {
  return (
    <section className="home-section process">
      <div className="home-heading">
        <div>
          <div className="eyebrow">{homeData.processSteps.kicker}</div>
          <h2>{homeData.processSteps.title}</h2>
        </div>
      </div>
      <div>
        {homeData.processSteps.steps.map((step) => (
          <article key={step.number}>
            <i>{step.number}</i>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            <a href={step.linkHref}>{step.linkText}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
