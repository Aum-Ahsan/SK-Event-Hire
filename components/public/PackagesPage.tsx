"use client";

import React, { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/common/Seo";
import { CONFIG } from "@/config/config";
import packagesPageData from "@/data/pages/packages.json";

export function PackagesCollectionsLanding() {
  const [eventType, setEventType] = useState("Wedding");
  const [eventDate, setEventDate] = useState("2026-09-12");
  const [guestCount, setGuestCount] = useState(60);
  const [faqOpen, setFaqOpen] = useState(0);

  const matchHref = `/request-quote?event=${encodeURIComponent(
    eventType
  )}&date=${eventDate}&guests=${guestCount}`;

  return (
    <div
      className="public-site package-landing"
      style={{
        fontFamily: CONFIG.typography.fontFamily.secondary,
        backgroundColor: CONFIG.colors.background.primary,
        color: CONFIG.colors.text.primary,
      }}
    >
      <Seo
        title={packagesPageData.meta?.title || "Curated Event Hire Packages | SK Event Hire Melbourne"}
        description={packagesPageData.meta?.description}
        keywords={packagesPageData.meta?.keywords}
      />
      <PublicHeader active="Packages" />
      <main>
        {/* HERO SECTION */}
        <section className="package-hero">
          <div className="package-hero-bg">
            <img
              src="/images/hero-marquee-event.png"
              alt="Everything you need, beautifully brought together"
            />
            <div className="package-hero-overlay" />
          </div>
          <div className="package-hero-content">
            <nav className="package-hero-breadcrumb">
              <a href="/">Home</a> / <span>Packages</span>
            </nav>
            <span className="package-hero-kicker">
              {packagesPageData.hero?.kicker || "CURATED EVENT HIRE"}
            </span>
            <h1 className="package-hero-title">
              {packagesPageData.hero?.title || "Everything you need, beautifully brought together."}
            </h1>
            <p className="package-hero-subtitle">
              {packagesPageData.hero?.subtitle ||
                "Start with a ready-made package, explore a coordinated collection or let our team tailor the right mix for your event."}
            </p>
            <div className="package-hero-actions">
              <a href="#packages" className="package-btn-primary">
                Explore packages
              </a>
              <a href="/request-quote" className="package-btn-secondary">
                Build a custom package
              </a>
            </div>
          </div>
        </section>

        {/* PLANNER INPUT FLOATING CARD */}
        <section className="package-planner-wrap">
          <div className="package-planner-card">
            <div className="planner-header">
              <span className="planner-kicker">FIND YOUR STARTING POINT</span>
              <h2>What are you planning?</h2>
              <p>We’ll suggest a practical package. Final availability is confirmed with your quote.</p>
            </div>
            <div className="planner-controls-row">
              <div className="planner-field">
                <label>Event type</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                >
                  <option>Wedding</option>
                  <option>Birthday & celebration</option>
                  <option>Corporate event</option>
                  <option>Community & cultural</option>
                  <option>Outdoor party</option>
                </select>
              </div>
              <div className="planner-field">
                <label>Event date</label>
                <input
                  type="text"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </div>
              <div className="planner-field">
                <label>Guest count</label>
                <div className="guest-stepper">
                  <button
                    type="button"
                    onClick={() => setGuestCount(Math.max(10, guestCount - 10))}
                  >
                    −
                  </button>
                  <input
                    aria-label="Guest count"
                    type="number"
                    value={guestCount}
                    onChange={(e) =>
                      setGuestCount(Math.max(10, Number(e.target.value) || 10))
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setGuestCount(guestCount + 10)}
                  >
                    ＋
                  </button>
                </div>
              </div>
              <a href={matchHref} className="planner-btn-submit">
                Show my matches
              </a>
            </div>
            <div className="planner-footer-note">
              <span>
                Recommended for {eventType.toLowerCase()} · {guestCount} guests
              </span>
              <b>Celebration Dinner</b>
              <a href="#packages">View package →</a>
            </div>
          </div>
        </section>

        {/* PLAN BY OCCASION SECTION */}
        <section className="package-section plan-by-occasion">
          <div className="split-heading-row">
            <div>
              <span className="section-kicker">PLAN BY OCCASION</span>
              <h2>Start with your event type</h2>
              <p>Browse ideas and package combinations designed around how your event will work.</p>
            </div>
            <a href="/collections" className="section-top-link">
              See all event types →
            </a>
          </div>
          <div className="occasion-grid">
            <a className="occasion-card large" href="/collection-wedding">
              <img src="/images/hero-event.png" alt="Weddings & engagements" />
              <div className="card-overlay" />
              <div className="card-text">
                <span className="card-badge">EVENT TYPE</span>
                <h3>Weddings & engagements</h3>
                <p>Ceremony, reception and elegant outdoor setups.</p>
                <em>Explore this event →</em>
              </div>
            </a>
            <a className="occasion-card" href="/collection-birthday">
              <img src="/images/decor-product.png" alt="Birthdays & celebrations" />
              <div className="card-overlay" />
              <div className="card-text">
                <span className="card-badge">EVENT TYPE</span>
                <h3>Birthdays & celebrations</h3>
                <p>Flexible furniture, lighting and party-ready packages.</p>
                <em>Explore this event →</em>
              </div>
            </a>
            <a className="occasion-card" href="/collection-corporate">
              <img src="/images/flooring-product.png" alt="Corporate events" />
              <div className="card-overlay" />
              <div className="card-text">
                <span className="card-badge">EVENT TYPE</span>
                <h3>Corporate events</h3>
                <p>Professional layouts for presentations, launches and networking.</p>
                <em>Explore this event →</em>
              </div>
            </a>
            <a className="occasion-card" href="/collection-community">
              <img src="/images/tableware-product.png" alt="Community & cultural" />
              <div className="card-overlay" />
              <div className="card-text">
                <span className="card-badge">EVENT TYPE</span>
                <h3>Community & cultural</h3>
                <p>Practical equipment for festivals, schools and community events.</p>
                <em>Explore this event →</em>
              </div>
            </a>
            <a className="occasion-card" href="/collection-outdoor">
              <img src="/images/lighting-product.png" alt="Outdoor parties" />
              <div className="card-overlay" />
              <div className="card-text">
                <span className="card-badge">EVENT TYPE</span>
                <h3>Outdoor parties</h3>
                <p>Weather-aware packages with marquees, lighting and heating.</p>
                <em>Explore this event →</em>
              </div>
            </a>
          </div>
        </section>

        {/* POPULAR PACKAGE STARTERS SECTION */}
        <section id="packages" className="package-section starters-section">
          <div className="split-heading-row">
            <div>
              <span className="section-kicker">POPULAR PACKAGE STARTERS</span>
              <h2>A simpler way to hire</h2>
              <p>Each package is a clear starting point. Quantities, colours, delivery and setup can be adjusted.</p>
            </div>
            <a href="#compare-packages" className="section-top-link">
              View package guide →
            </a>
          </div>
          <div className="curated-starters-grid">
            {[
              {
                title: "Backyard Celebration",
                guestBadge: "Best for 30-50 guests",
                price: "$420",
                image: "/images/hero-event.png",
                slug: "backyard",
                items: [
                  "40 white folding chairs",
                  "6 trestle tables",
                  "White table linen",
                  "Warm festoon lighting",
                ],
              },
              {
                title: "Celebration Dinner",
                guestBadge: "Best for 50-80 guests",
                price: "$1,050",
                image: "/images/tableware-product.png",
                slug: "celebration-dinner",
                items: [
                  "60 Tiffany chairs",
                  "8 banquet tables",
                  "Linen and dinnerware",
                  "Delivery coordination",
                ],
              },
              {
                title: "Outdoor Winter Event",
                guestBadge: "Best for 60-100 guests",
                price: "$2,450",
                image: "/images/marquee-product.png",
                slug: "outdoor-winter",
                items: [
                  "6m x 12m marquee",
                  "80 chairs and tables",
                  "4 mushroom heaters",
                  "Festoon lighting",
                ],
              },
              {
                title: "Corporate Presentation",
                guestBadge: "Best for 80-120 guests",
                price: "$1,900",
                image: "/images/flooring-product.png",
                slug: "corporate-presentation",
                items: [
                  "100 conference chairs",
                  "Stage and lectern",
                  "AV-ready layout",
                  "Delivery and setup",
                ],
              },
            ].map((pkg) => (
              <article className="starter-package-card" key={pkg.title}>
                <div className="card-img-wrap">
                  <img src={pkg.image} alt={pkg.title} />
                  <span className="guest-badge">{pkg.guestBadge}</span>
                  <button type="button" className="fav-btn">
                    ♡
                  </button>
                </div>
                <div className="card-body">
                  <span className="card-kicker">READY-MADE PACKAGE</span>
                  <h3>{pkg.title}</h3>
                  <ul className="package-inclusions-list">
                    {pkg.items.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>
                  <div className="card-price-row">
                    <div>
                      <small>Package from</small>
                      <b>{pkg.price}</b>
                    </div>
                    <span className="gst-note">
                      GST included
                      <br />
                      <small>delivery & setup calculated next</small>
                    </span>
                  </div>
                  <a
                    href={`/package-${pkg.slug}`}
                    className="btn-customize"
                  >
                    View & customise
                  </a>
                  <button
                    type="button"
                    className="btn-compare"
                    onClick={() => (location.href = matchHref)}
                  >
                    + Compare package
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="starters-footer-banner">
            <span className="info-icon">🛈</span>
            <p>
              <b>Packages are flexible.</b> Swap colours, change quantities, add accessories or request complete delivery and setup.
            </p>
            <a href="/contact">Ask about a package</a>
          </div>
        </section>

        {/* COLLECTIONS SECTION */}
        <section className="package-section collections-section">
          <div className="split-heading-row">
            <div>
              <span className="section-kicker">SHOP A COORDINATED LOOK</span>
              <h2>Collections made to work together</h2>
              <p>Explore products grouped by style and occasion, then add only what your event needs.</p>
            </div>
            <a href="/collections" className="section-top-link">
              Browse all collections →
            </a>
          </div>
          <div className="collections-grid">
            {[
              [
                "Classic White Wedding",
                "Timeless white seating, linen, ceremony furniture and warm lighting.",
                "From $980",
                "/images/hero-event.png",
                "classic-white",
              ],
              [
                "Modern Corporate",
                "Clean tables, black seating, staging and presentation essentials.",
                "From $1,250",
                "/images/flooring-product.png",
                "modern-corporate",
              ],
              [
                "Rustic Garden",
                "Natural timber furniture, festoon lights and relaxed outdoor details.",
                "From $760",
                "/images/tableware-product.png",
                "rustic-garden",
              ],
              [
                "Elegant Dinner",
                "Banquet tables, Tiffany chairs, tableware and refined linen.",
                "From $1,480",
                "/images/lighting-product.png",
                "elegant-dinner",
              ],
              [
                "Winter Outdoor",
                "Marquees, heaters, covered dining and warm ambient lighting.",
                "From $1,850",
                "/images/marquee-product.png",
                "winter-outdoor",
              ],
              [
                "Kids & Family Party",
                "Practical seating, trestle tables, shade and easy party extras.",
                "From $360",
                "/images/decor-product.png",
                "kids-family",
              ],
            ].map((col) => (
              <article className="collection-card" key={col[0]}>
                <a href={`/collection-${col[4]}`} className="card-thumb">
                  <img src={col[3]} alt={col[0]} />
                </a>
                <div className="card-content">
                  <span className="card-kicker">CURATED COLLECTION</span>
                  <h3>{col[0]}</h3>
                  <p>{col[1]}</p>
                  <div className="card-footer">
                    <b>{col[2]}</b>
                    <a href={`/collection-${col[4]}`}>View collection →</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* BUILD YOUR OWN PACKAGE BANNER */}
        <section className="build-custom-banner">
          <div className="build-custom-content">
            <span className="banner-kicker">BUILD YOUR OWN PACKAGE</span>
            <h2>Need something more specific?</h2>
            <p>
              Choose a starting style and tell us about your venue, guest count and priorities. Our team will help combine products, quantities, delivery and setup.
            </p>
            <div className="build-steps-row">
              <div>
                <b>01</b>
                <span>Share your event</span>
              </div>
              <div>
                <b>02</b>
                <span>Choose a style</span>
              </div>
              <div>
                <b>03</b>
                <span>Review your quote</span>
              </div>
            </div>
            <div className="banner-actions">
              <a href="/request-quote" className="btn-build">
                Build my package
              </a>
              <a href="/contact" className="btn-talk">
                Talk to a planner
              </a>
            </div>
          </div>
          <div className="build-custom-img">
            <img
              src="/images/event-planning-hero.png"
              alt="Custom package planning"
            />
          </div>
        </section>

        {/* PACKAGE COMPARISON SECTION */}
        <section id="compare-packages" className="package-section compare-section">
          <div className="compare-card-container">
            <span className="section-kicker">PACKAGE COMPARISON</span>
            <h2>Find the right starting point</h2>
            <p>Compare typical capacity and inclusions. Final quantities depend on your venue and event layout.</p>

            <div className="compare-table-responsive">
              <div className="compare-grid">
                <div className="row-header">Package</div>
                {[
                  {
                    title: "Backyard Celebration",
                    price: "From $420",
                    image: "/images/hero-event.png",
                  },
                  {
                    title: "Celebration Dinner",
                    price: "From $1,050",
                    image: "/images/tableware-product.png",
                  },
                  {
                    title: "Outdoor Winter Event",
                    price: "From $2,450",
                    image: "/images/marquee-product.png",
                  },
                  {
                    title: "Corporate Presentation",
                    price: "From $1,900",
                    image: "/images/flooring-product.png",
                  },
                ].map((pkg) => (
                  <div className="pkg-col-header" key={pkg.title}>
                    <img src={pkg.image} alt={pkg.title} />
                    <b>{pkg.title}</b>
                    <small>{pkg.price}</small>
                  </div>
                ))}

                <div className="row-header">Suggested guests</div>
                <div>30–50</div>
                <div>50–80</div>
                <div>60–100</div>
                <div>80–120</div>

                <div className="row-header">Seating & tables</div>
                <div>Included</div>
                <div>Included</div>
                <div>Included</div>
                <div>Included</div>

                <div className="row-header">Marquee</div>
                <div>Optional</div>
                <div>Optional</div>
                <div>Included</div>
                <div>Optional</div>

                <div className="row-header">Heating</div>
                <div>Optional</div>
                <div>Optional</div>
                <div>Included</div>
                <div>Optional</div>

                <div className="row-header">Lighting</div>
                <div>Included</div>
                <div>Optional</div>
                <div>Included</div>
                <div>AV ready</div>

                <div className="row-header">Setup support</div>
                <div>Optional</div>
                <div>Optional</div>
                <div>Recommended</div>
                <div>Included</div>

                <div className="row-header"></div>
                {[
                  "backyard",
                  "celebration-dinner",
                  "outdoor-winter",
                  "corporate-presentation",
                ].map((slug) => (
                  <div key={slug}>
                    <a
                      href={`/package-${slug}`}
                      className="btn-table-action"
                    >
                      View package
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HOW PACKAGE HIRE WORKS */}
        <section className="package-steps-section">
          <div className="package-section">
            <span className="section-kicker">HOW PACKAGE HIRE WORKS</span>
            <h2>From idea to event day</h2>
            <div className="steps-cards-row">
              {[
                [
                  "01",
                  "Choose a starting point",
                  "Select a package, collection or event type.",
                ],
                [
                  "02",
                  "Tailor the details",
                  "Adjust quantities, colours, dates and optional extras.",
                ],
                [
                  "03",
                  "Confirm logistics",
                  "Review delivery, pickup, setup, access and final pricing.",
                ],
                [
                  "04",
                  "Enjoy your event",
                  "We prepare your equipment for the confirmed booking.",
                ],
              ].map((step) => (
                <article className="step-card" key={step[0]}>
                  <span className="step-badge">{step[0]}</span>
                  <h3>{step[1]}</h3>
                  <p>{step[2]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PACKAGE QUESTIONS / FAQS */}
        <section className="package-section faq-section">
          <div className="faq-split-container">
            <div className="faq-left-col">
              <span className="section-kicker">PACKAGE QUESTIONS</span>
              <h2>Before you choose</h2>
              <p>Clear answers for planning your event-hire package.</p>
              <a href="/help" className="btn-faq-link">
                View all FAQs
              </a>
            </div>
            <div className="faq-right-col">
              {[
                "Can I change the products or quantities in a package?",
                "Are delivery and setup included in the displayed price?",
                "What happens if an item is unavailable for my date?",
                "Can I collect and return a package myself?",
                "When is the final package price confirmed?",
              ].map((q, i) => (
                <div
                  className={`faq-accordion-item ${faqOpen === i ? "open" : ""}`}
                  key={q}
                >
                  <button
                    type="button"
                    onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}
                  >
                    <span>{q}</span>
                    <b>{faqOpen === i ? "−" : "＋"}</b>
                  </button>
                  {faqOpen === i && (
                    <p>
                      Yes. Every package is a flexible starting point. Colours, quantities and accessories can be adjusted before the quote is approved.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA BANNER */}
        <section className="package-final-cta">
          <div className="cta-inner">
            <div>
              <span className="cta-kicker">READY TO PLAN?</span>
              <h2>Start with a package that fits.</h2>
              <p>Browse a ready-made option or ask us to tailor one for your event.</p>
            </div>
            <div className="cta-buttons">
              <a href="#packages" className="btn-cta-white">
                Explore packages
              </a>
              <a href="/request-quote" className="btn-cta-outline">
                Get a tailored quote
              </a>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

export function PackagesPage({ detail }: { detail?: string }) {
  return <PackagesCollectionsLanding />;
}
