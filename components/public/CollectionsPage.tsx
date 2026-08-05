"use client";

import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { hireProducts } from "@/lib/data";
import collectionsData from "@/data/pages/collections.json";

export function CollectionsPage({ type }: { type?: string }) {
  const title = type === "weddings" ? collectionsData.hero.weddingTitle : collectionsData.hero.title;
  const subtitle = type ? collectionsData.hero.weddingSubtitle : collectionsData.hero.subtitle;

  return (
    <div className="public-site">
      <PublicHeader />
      <main>
        <section className="simple-hero">
          <div className="eyebrow">{collectionsData.hero.kicker}</div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </section>
        <section className="public-section">
          <div className="collection-grid">
            {collectionsData.collections.map((c) => (
              <a href={c.href} key={c.name}>
                <img src={c.image} alt={c.name} />
                <span>
                  <small>Explore collection</small>
                  <h2>{c.name}</h2>
                  <p>{c.subtitle}</p>
                  <b>View collection →</b>
                </span>
              </a>
            ))}
          </div>
        </section>
        {type && (
          <section className="catalogue-section">
            <div className="section-intro">
              <div>
                <div className="eyebrow">Wedding favourites</div>
                <h2>Build a coordinated look</h2>
              </div>
            </div>
            <div className="product-list-grid">
              {hireProducts.slice(0, 6).map((p) => (
                <article className="product-list-card" key={p.slug}>
                  <a href={`/product-${p.slug}`}>
                    <img src={p.image} alt={p.name} />
                  </a>
                  <div>
                    <small>{p.category}</small>
                    <h3>{p.name}</h3>
                    <p>{p.summary}</p>
                    <footer>
                      <b>{p.price}</b>
                      <a href={`/product-${p.slug}`}>View →</a>
                    </footer>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
      <PublicFooter />
    </div>
  );
}
