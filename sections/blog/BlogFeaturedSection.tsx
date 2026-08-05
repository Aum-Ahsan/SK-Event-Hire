import React from "react";

export function BlogFeaturedSection() {
  return (
    <section className="featured-guide editorial-section">
      <img
        src="/images/marquee-product.png"
        alt="Round tables arranged inside a marquee"
      />
      <div>
        <span>EVENT PLANNING</span>
        <h2>How Many Tables and Chairs Do I Need?</h2>
        <p>
          A simple guest-count guide for ceremony, seated dining and cocktail
          layouts, with practical space and access checks.
        </p>
        <a href="/blog-how-many-tables-and-chairs">Read this guide →</a>
      </div>
    </section>
  );
}
