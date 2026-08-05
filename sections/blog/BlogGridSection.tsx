import React from "react";

export function BlogGridSection({
  filtered,
  query,
}: {
  filtered: [string, string, string][];
  query: string;
}) {
  return (
    <section id="latest-guides" className="latest-guides">
      <div className="editorial-section">
        <header>
          <div>
            <span>LATEST ARTICLES</span>
            <h2>Latest event guides</h2>
          </div>
          <a href="#guide-search">View all guides</a>
        </header>
        <div>
          {filtered.map((g) => (
            <article key={g[0]}>
              <img src={g[2]} alt={g[0]} />
              <small>{g[1]}</small>
              <h3>{g[0]}</h3>
              <p>
                Clear, practical advice from the SK Event Hire planning and operations team.
              </p>
              <a href="/blog-how-many-tables-and-chairs">Read guide →</a>
            </article>
          ))}
        </div>
        {!filtered.length && <p>No planning guides match “{query}”.</p>}
      </div>
    </section>
  );
}
