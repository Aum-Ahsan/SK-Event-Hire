import React from "react";
import productsData from "@/data/pages/products.json";

export function ProductsHeroSection() {
  return (
    <section className="catalogue-hero">
      <img
        className="header-image-standard"
        src="/images/hero-event.png"
        alt="A complete Melbourne event hire setup"
      />
      <div>
        <div className="product-crumb">
          <a href="/">Home</a>
          <span>›</span>Hire Products
        </div>
        <div className="eyebrow">{productsData.hero.kicker}</div>
        <h1>{productsData.hero.title}</h1>
        <p>{productsData.hero.subtitle}</p>
      </div>
    </section>
  );
}
