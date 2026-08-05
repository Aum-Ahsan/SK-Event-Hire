"use client";

import React, { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/common/Seo";
import { CONFIG } from "@/config/config";
import { showcaseCards } from "@/lib/data";
import galleryData from "@/data/pages/gallery.json";

export function GalleryStoryPage() {
  return (
    <div className="public-site editorial-page story-detail">
      <PublicHeader active="Gallery" />
      <main>
        <section className="case-banner event-result-hero">
          <img
            src="/images/hero-event.png"
            alt="Weather-ready garden reception"
          />
          <div>
            <a href="/gallery">← Back to gallery</a>
            <span>THE FINAL RESULT</span>
            <h1>Weather-ready garden reception</h1>
            <p>Warm, welcoming and ready before the first guest arrived.</p>
            <small>Richmond, Victoria · 80 guests · Full-service setup</small>
          </div>
        </section>
        <section className="editorial-section case-story">
          <div>
            <span className="section-kicker">THE BRIEF</span>
            <h2>A warm outdoor celebration with a practical weather plan</h2>
            <p>
              The couple wanted an intimate garden atmosphere without risking comfort
              or logistics. The plan paired natural timber furniture with covered
              dining, layered lighting and a clear wet-weather fallback.
            </p>
            <div className="story-stats">
              <b>80<small>guests</small></b>
              <b>5 hrs<small>setup</small></b>
              <b>2<small>crew</small></b>
              <b>1<small>delivery</small></b>
            </div>
          </div>
          <img
            src="/images/warehouse-team.png"
            alt="Event planners reviewing the setup plan"
          />
        </section>
        <section className="editorial-section case-products">
          <div>
            <span className="section-kicker">WHAT MADE IT WORK</span>
            <h2>Products and services working as one plan</h2>
            {[
              ["Natural Bentwood Chairs", "80 × dining chairs", "$352"],
              ["Rustic Timber Tables", "10 × 1.8m tables", "$420"],
              ["Warm Festoon Lighting", "4 × lighting runs", "$380"],
              ["Marquee & weather cover", "Installed structure", "$1,850"],
            ].map((x) => (
              <div className="case-product-row" key={x[0]}>
                <img
                  src={
                    x[0].includes("Chair")
                      ? "/images/chairs-product.png"
                      : x[0].includes("Table")
                      ? "/images/tables-product.png"
                      : x[0].includes("Marquee")
                      ? "/images/marquee-product.png"
                      : "/images/lighting-product.png"
                  }
                  alt=""
                />
                <span>
                  <b>{x[0]}</b>
                  <small>{x[1]}</small>
                </span>
                <strong>{x[2]}</strong>
              </div>
            ))}
          </div>
          <div className="case-collage">
            <img src="/images/hero-event.png" alt="Finished dining setup" />
            <img src="/images/chairs-product.png" alt="White chairs" />
            <img src="/images/decor-product.png" alt="Garden details" />
          </div>
        </section>
        <section className="case-lesson editorial-section">
          <div className="case-collage">
            <img src="/images/lighting-product.png" alt="Warm lighting" />
            <img src="/images/hero-event.png" alt="Dining layout" />
            <img src="/images/decor-product.png" alt="Styled table and garden details" />
          </div>
          <div>
            <span className="section-kicker">WHY THIS LAYOUT WORKED</span>
            <h2>
              A clear layout, covered dining and an organised setup sequence
            </h2>
            <p>
              One circulation route kept service practical while the lighting layers
              made the garden feel intimate after dark.
            </p>
            <blockquote>
              Practical takeaway: build the weather plan into the layout from the
              beginning.
            </blockquote>
            <a href="/request-quote">Build my event options</a>
          </div>
        </section>
        <section className="case-final">
          <img src="/images/hero-event.png" alt="Garden event" />
          <div>
            <span>PLANNING YOUR EVENT?</span>
            <h2>Use this event as a practical starting point.</h2>
            <p>
              Tell us what you liked and we’ll adapt the products, quantities and
              logistics for your venue.
            </p>
            <a href="/request-quote">Build a similar event</a>
            <a href="/products">Explore hire range</a>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

export function GalleryCaseStudiesPage({ story = false }: { story?: boolean }) {
  const [visible, setVisible] = useState(8);
  const [activeTag, setActiveTag] = useState("All");
  const [preview, setPreview] = useState<
    (typeof showcaseCards)[number] | null
  >(null);
  const shown = showcaseCards.filter(
    (x) => activeTag === "All" || x.tags.includes(activeTag as never)
  );
  if (story) return <GalleryStoryPage />;
  return (
    <div
      className="public-site editorial-page"
      style={{
        fontFamily: CONFIG.typography.fontFamily.secondary,
        backgroundColor: CONFIG.colors.background.primary,
        color: CONFIG.colors.text.primary,
      }}
    >
      <Seo
        title={galleryData.meta?.title}
        description={galleryData.meta?.description}
        keywords={galleryData.meta?.keywords}
      />
      <PublicHeader active="Gallery" />
      <main>
        <section className="gallery-restored-hero">
          <div>
            <span>{galleryData.hero.kicker}</span>
            <h1>{galleryData.hero.title}</h1>
            <p>{galleryData.hero.subtitle}</p>

            <a href="#gallery-browser">Explore the gallery ↓</a>
          </div>
          <img
            src="/images/hero-event.png"
            alt="Warm outdoor wedding reception prepared by SK Event Hire"
          />
        </section>
        <section
          id="gallery-browser"
          className="gallery-browser gallery-listing-only"
        >
          <div className="editorial-section">
            <div className="filter-pills gallery-chip-bar">
              {["All", "Wedding", "Outdoor", "Warm lighting"].map((tag) => (
                <button
                  className={activeTag === tag ? "active" : ""}
                  onClick={() => {
                    setActiveTag(tag);
                    setVisible(8);
                  }}
                  key={tag}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="masonry-gallery gallery-event-grid">
              {shown.slice(0, visible).map((x) => (
                <article key={x.title}>
                  <button
                    className="gallery-image-button"
                    onClick={() => setPreview(x)}
                    aria-label={`Preview ${x.title}`}
                  >
                    <img src={x.image} alt={x.title} />
                    <span>View image</span>
                  </button>
                  <div className="gallery-card-details">
                    <div className="gallery-card-tags">
                      {x.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <a
                      className="gallery-event-title"
                      href={`/gallery-event-${x.slug}`}
                    >
                      <h3>{x.title}</h3>
                    </a>
                    <b>{x.meta}</b>
                    <p>{x.details}</p>
                    <a
                      className="gallery-view-action"
                      href={`/gallery-event-${x.slug}`}
                    >
                      View event details <span>→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
            {visible < shown.length && (
              <button
                className="load-more"
                onClick={() => setVisible(visible + 4)}
              >
                Load more events
              </button>
            )}
          </div>
        </section>
        {preview && (
          <div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${preview.title} image preview`}
            onClick={() => setPreview(null)}
          >
            <div onClick={(e) => e.stopPropagation()}>
              <button
                className="gallery-lightbox-close"
                onClick={() => setPreview(null)}
                aria-label="Close image preview"
              >
                ×
              </button>
              <img src={preview.image} alt={preview.title} />
              <footer>
                <div>
                  <b>{preview.title}</b>
                  <span>{preview.meta}</span>
                </div>
                <a href={`/gallery-event-${preview.slug}`}>
                  View event details →
                </a>
              </footer>
            </div>
          </div>
        )}
      </main>
      <PublicFooter />
    </div>
  );
}
