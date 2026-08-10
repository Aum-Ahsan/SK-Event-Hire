"use client";

import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/common/Seo";
import { CONFIG } from "@/config/config";
import { genericPages } from "@/lib/data";
import aboutPageData from "@/data/pages/about.json";
import { AboutPage } from "./AboutPage";
import { SitemapPage } from "./SitemapPage";
import { EventPlanningConsultationPage } from "./EventPlanningConsultationPage";
import { ReviewsRatingsPage } from "./ReviewsRatingsPage";
import { PublicQuotePage } from "./PublicQuotePage";
import { LegalPage } from "./LegalPage";

export {
  SitemapPage,
  EventPlanningConsultationPage,
  ReviewsRatingsPage,
  PublicQuotePage,
  LegalPage,
};

export function GenericPublicPage({ kind }: { kind: string }) {
  if (kind === "about") {
    return <AboutPage />;
  }

  const p = genericPages[kind] || genericPages.planning;

  return (
    <div
      className="public-site"
      style={{
        fontFamily: CONFIG.typography.fontFamily.secondary,
        backgroundColor: CONFIG.colors.background.primary,
        color: CONFIG.colors.text.primary,
      }}
    >
      <Seo
        title={p.title}
        description={p.text}
      />
      <PublicHeader active="" />
      <main className="public-main">
        <section className="image-hero">
          <img src={p.image} alt={p.title} />
          <div>
            <div className="eyebrow">{p.eyebrow}</div>
            <h1>{p.title}</h1>
            <p>{p.text}</p>
            <div className="hero-actions">
              <a className="public-cta" href="/request-quote">
                Request a quote
              </a>
              <a className="outline-cta" href="/contact">
                Talk to the team
              </a>
            </div>
          </div>
        </section>
        <section className="public-section">
          <div className="feature-grid">
            {p.items.map((x: [string, string], i: number) => (
              <article className="feature-card" key={x[0]}>
                <i>{String(i + 1).padStart(2, "0")}</i>
                <h3>{x[0]}</h3>
                <p>{x[1]}</p>
                <a href="/contact">Ask about this →</a>
              </article>
            ))}
          </div>
        </section>
        <section className="final-cta compact">
          <div className="eyebrow">Build your event brief</div>
          <h2>Ready to check products, dates and logistics?</h2>
          <a className="public-cta" href="/request-quote">
            Start a quotation request
          </a>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
