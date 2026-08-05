import React from "react";
import helpData from "@/data/pages/help.json";

export function HelpHeroSection({
  query,
  setQuery,
  onSearch,
}: {
  query: string;
  setQuery: (q: string) => void;
  onSearch: () => void;
}) {
  return (
    <section className="help-hero">
      <div>
        <span>{helpData.hero.kicker}</span>
        <h1>{helpData.hero.title}</h1>
        <p>{helpData.hero.subtitle}</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
        >
          <label>
            ⌕
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help articles, policies or bookings"
            />
          </label>
          <button type="submit">Search help</button>
        </form>
        <small>Popular: delivery · deposits · returns · cancellations</small>
      </div>
      <div className="help-illustration">
        <i>?</i>
        <b>⌕</b>
        <span>HELP</span>
      </div>
    </section>
  );
}
