import React from "react";
import blogData from "@/data/pages/blog.json";

export function BlogHeroSection({
  query,
  setQuery,
}: {
  query: string;
  setQuery: (q: string) => void;
}) {
  return (
    <section className="blog-hero">
      <div>
        <span>{blogData.hero.kicker}</span>
        <h1>{blogData.hero.title}</h1>
        <p>{blogData.hero.subtitle}</p>

        <label>
          ⌕
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search planning guides"
          />
          <button>Search</button>
        </label>
      </div>
      <img
        className="header-image-standard"
        src="/images/tableware-product.png"
        alt="Elegant event planning notebook and table setting"
      />
    </section>
  );
}
