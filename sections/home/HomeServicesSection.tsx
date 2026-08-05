import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeServicesSection() {
  const data = (homeData as any).readyMadeCombinations || (homeData as any).servicesFitYourEvent;

  if (!data) return null;

  return (
    <section className="home-section warm">
      <div className="home-heading">
        <div>
          <div className="eyebrow">{data.kicker}</div>
          <h2>{data.title}</h2>
          <p>{data.subtitle}</p>
        </div>
        <a href={data.linkHref}>{data.linkText}</a>
      </div>
      <div className="service-grid package-card-grid">
        {(data.packages || data.services || []).map((srv: any) => (
          <article className="package-card" key={srv.name || srv.title}>
            <div className="package-card-header">
              <img src={srv.image} alt={srv.name || srv.title} />
              <h3>{srv.name || srv.title}</h3>
            </div>
            <div className="package-card-body">
              <small>{srv.capacity || srv.badge}</small>
              <ul className="package-items-list">
                {Array.isArray(srv.items)
                  ? srv.items.map((item: string, idx: number) => (
                      <li key={idx}>• {item}</li>
                    ))
                  : srv.description
                  ? srv.description.split(", ").map((item: string, idx: number) => (
                      <li key={idx}>• {item}</li>
                    ))
                  : null}
              </ul>
              <div className="package-card-footer">
                <b>{srv.price}</b>
                <a href={srv.href || data.linkHref} aria-label="View package details">→</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
