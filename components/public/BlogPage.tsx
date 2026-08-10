"use client";

import React, { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/common/Seo";
import { CONFIG } from "@/config/config";
import { guides } from "@/lib/data";
import blogData from "@/data/pages/blog.json";
import { BlogHeroSection } from "@/sections/blog/BlogHeroSection";
import { BlogFeaturedSection } from "@/sections/blog/BlogFeaturedSection";
import { BlogGridSection } from "@/sections/blog/BlogGridSection";
import { BlogArticlePage } from "./BlogArticlePage";

export { BlogArticlePage };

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
        <BlogHeroSection query={query} setQuery={setQuery} />
        <BlogFeaturedSection />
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
        <BlogGridSection filtered={filtered} query={query} />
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

export { BlogResourceCentrePage as BlogPage };
