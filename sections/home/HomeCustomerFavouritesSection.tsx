import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeCustomerFavouritesSection() {
  return (
    <section className="home-section cool">
      <div className="home-heading">
        <div>
          <div className="eyebrow">{homeData.customerFavourites.kicker}</div>
          <h2>{homeData.customerFavourites.title}</h2>
          <p>{homeData.customerFavourites.subtitle}</p>
        </div>
        <a href={homeData.customerFavourites.linkHref}>{homeData.customerFavourites.linkText}</a>
      </div>
      <div className="popular-grid">
        {homeData.customerFavourites.products.map((prod) => (
          <article key={prod.name}>
            <a href={prod.href}>
              <img src={prod.image} alt={prod.name} />
            </a>
            <div>
              <small>{prod.category}</small>
              <h3>{prod.name}</h3>
              <span>
                {prod.stars} <em>{prod.rating}</em>
              </span>
              <b>{prod.price}</b>
              <a href={prod.href} aria-label="Add to favorites">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
