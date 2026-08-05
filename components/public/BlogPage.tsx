"use client";

import React, { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/common/Seo";
import { CONFIG } from "@/config/config";
import { guides } from "@/lib/data";
import blogData from "@/data/pages/blog.json";

export function BlogArticlePage() {
  return (
    <div className="public-site blog-resource article-detail">
      <PublicHeader active="Blog" />
      <main>
        <div className="detail-back">
          <a href="/blog">← Back to planning guides</a>
        </div>
        <article className="guide-article">
          <header>
            <div>
              <span>EVENT PLANNING GUIDE</span>
              <h1>How Many Tables and Chairs Do I Need?</h1>
              <p>
                A practical guide to calculating event seating and table quantities
                without crowding the room.
              </p>
              <small>
                By SK Event Hire planning team · Updated 24 July 2026 · 8 minute
                read
              </small>
            </div>
            <img
              src="/images/marquee-product.png"
              alt="Marquee table layout example"
            />
          </header>
          <div className="article-layout">
            <aside>
              <b>In this guide</b>
              {[
                "Start with your event style",
                "Estimate chair quantities",
                "Estimate table quantities",
                "Compare layouts",
                "Space and access",
              ].map((x, i) => (
                <a href={`#guide-${i + 1}`} key={x}>
                  {i + 1}. {x}
                </a>
              ))}
              <a href="/request-quote">Get planning help</a>
            </aside>
            <div className="article-copy">
              <p>
                You can calculate a reliable starting quantity using your confirmed
                guest count, event format and the way each space will be used.
              </p>
               architectural blockquote example
              <blockquote>
                <b>Quick planning rule</b> Start with one chair per seated guest, then
                add only the furniture required by each distinct event zone.
              </blockquote>
              {[
                "Start with your event style",
                "Estimate chair quantities",
                "Estimate table quantities",
                "Compare layout examples",
                "Space, access and confirmation",
              ].map((x, i) => (
                <section id={`guide-${i + 1}`} key={x}>
                  <h2>
                    {i + 1}. {x}
                  </h2>
                  <p>
                    Plan this stage against your guest count, venue dimensions,
                    accessible routes, service paths and the exact hire products
                    selected.
                  </p>
                  {i === 3 && (
                    <img
                      src="/images/marquee-product.png"
                      alt="Example event layout"
                    />
                  )}
                </section>
              ))}
              <a className="public-cta" href="/request-quote">
                Ask us to check your layout →
              </a>
            </div>
          </div>
        </article>
      </main>
      <PublicFooter />
    </div>
  );
}

export function BlogResourceCentrePage({ article = false }: { article?: boolean }) {
  const [query, setQuery] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const filtered = guides.filter((g) =>
    g[0].toLowerCase().includes(query.toLowerCase())
  );
  if (article) return <BlogArticlePage />;
  return (
    <div
      className="public-site blog-resource"
      style={{
        fontFamily: CONFIG.typography.fontFamily.secondary,
        backgroundColor: CONFIG.colors.background.primary,
        color: CONFIG.colors.text.primary,
      }}
    >
      <Seo
        title={blogData.meta?.title}
        description={blogData.meta?.description}
        keywords={blogData.meta?.keywords}
      />
      <PublicHeader active="Blog" />
      <main>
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
            src="/images/tableware-product.png"
            alt="Elegant event planning notebook and table setting"
          />
        </section>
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
        <section className="topic-browser editorial-section">
          <span>BROWSE BY TOPIC</span>
          <h2>Browse planning topics</h2>
          <div>
            {[
              "Planning basics",
              "Tables & chairs",
              "Marquees",
              "Delivery & setup",
              "Lighting",
              "Weather",
              "Venues",
              "Guest experience",
            ].map((x, i) => (
              <a href="#latest-guides" key={x}>
                <i>{["▣", "◫", "⌂", "▤", "✦", "☂", "⌖", "♡"][i]}</i>
                <b>{x}</b>
                <small>Guides and checklists →</small>
              </a>
            ))}
          </div>
        </section>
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
                    Clear, practical advice from the SK Event Hire planning and
                    operations team.
                  </p>
                  <a href="/blog-how-many-tables-and-chairs">Read guide →</a>
                </article>
              ))}
            </div>
            {!filtered.length && <p>No planning guides match “{query}”.</p>}
          </div>
        </section>
        <section id="guide-search" className="guide-search editorial-section">
          <div>
            <span>FIND A GUIDE</span>
            <h2>Find the answer you need</h2>
            <p>Search by product, venue, layout or delivery question.</p>
          </div>
          <form onSubmit={(e) => e.preventDefault()}>
            <label>
              ⌕
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles and guides"
              />
              <button>Search</button>
            </label>
            <select>
              <option>All topics</option>
              <option>Planning basics</option>
              <option>Products</option>
              <option>Delivery</option>
            </select>
            <select>
              <option>Most helpful</option>
              <option>Newest</option>
            </select>
            {!filtered.length && (
              <aside>
                <b>No guides found for “{query}”.</b>
                <p>Try a shorter search or browse all planning topics.</p>
                <button type="button" onClick={() => setQuery("")}>
                  Clear search
                </button>
                <a href="#latest-guides">Ask the planning team</a>
              </aside>
            )}
          </form>
        </section>
        <section className="article-entry editorial-section">
          <span>FEATURED LONG-FORM GUIDE</span>
          <h2>Ready for the complete planning guide?</h2>
          <p>
            Open the dedicated article page for layouts, quantities, examples and
            venue checks.
          </p>
          <a
            className="public-cta"
            href="/blog-how-many-tables-and-chairs"
          >
            Read complete guide →
          </a>
        </section>
        <section className="mentioned-products">
          <div className="editorial-section">
            <header>
              <div>
                <span>PRODUCTS IN THIS GUIDE</span>
                <h2>Products mentioned in this guide</h2>
              </div>
              <a href="/products">Browse all products</a>
            </header>
            <div>
              {[
                ["White Bentwood Chair", "/images/chairs-product.png"],
                ["Rustic Timber Trestle Table", "/images/tables-product.png"],
                ["Round Dining Table", "/images/tableware-product.png"],
                ["Table & Tableware Package", "/images/decor-product.png"],
              ].map((x) => (
                <article key={x[0]}>
                  <img src={x[1]} alt={x[0]} />
                  <h3>{x[0]}</h3>
                  <a href="/products">Check availability</a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="blog-advice">
          <img src="/images/warehouse-team.png" alt="Event planner advising customers" />
          <div>
            <span>PRACTICAL EVENT SUPPORT</span>
            <h2>Need advice for your event?</h2>
            <p>
              Share your guest count and venue details. We’ll help calculate a
              practical starting list.
            </p>
            <a href="/planning">Ask a planning specialist</a>
            <small>No obligation · Melbourne support</small>
          </div>
        </section>
        <section className="keep-planning editorial-section">
          <span>KEEP READING</span>
          <h2>Keep planning</h2>
          <div>
            {guides.slice(0, 3).map((g) => (
              <article key={g[0]}>
                <img src={g[2]} alt={g[0]} />
                <h3>{g[0]}</h3>
                <a href="/blog-how-many-tables-and-chairs">Read guide →</a>
              </article>
            ))}
          </div>
        </section>
        <section className="newsletter">
          <div>
            <b>Helpful ideas, occasionally</b>
            <p>Practical planning guides and seasonal event advice.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}
          >
            <input type="email" required placeholder="Email address" />
            <button>{subscribed ? "Subscribed ✓" : "Subscribe"}</button>
            <small>
              {subscribed
                ? "✓ You’re subscribed. Check your inbox for confirmation."
                : "No spam. Unsubscribe whenever you like."}
            </small>
          </form>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
