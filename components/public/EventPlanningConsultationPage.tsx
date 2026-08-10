"use client";

import React, { useState, useRef } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/common/Seo";
import { CONFIG } from "@/config/config";
import planningPageData from "@/data/pages/planning.json";

export function EventPlanningConsultationPage() {
  const [support, setSupport] = useState("Styling consultation");
  const supportOptions = planningPageData.supportOptions;
  const eventHelp = [
    [
      "Weddings",
      "Ceremony, dining, lighting and weather-ready reception planning.",
      "/images/marquee-product.png",
    ],
    [
      "Private celebrations",
      "Birthdays, anniversaries and intimate milestone events.",
      "/images/decor-product.png",
    ],
    [
      "Long-table dinners",
      "Practical layouts, tableware, linen and warm lighting.",
      "/images/hero-event.png",
    ],
    [
      "Baby showers",
      "Relaxed seating, shade, tables and coordinated details.",
      "/images/lounge-product.png",
    ],
    [
      "Backyard events",
      "Flexible outdoor plans with cover and lighting options.",
      "/images/lighting-product.png",
    ],
    [
      "Corporate events",
      "Professional guest flow, staging, furniture and logistics.",
      "/images/flooring-product.png",
    ],
    [
      "Community events",
      "Scalable layouts, equipment, access and supplier timing.",
      "/images/tables-product.png",
    ],
  ];
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -280 : 280;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div
      className="public-site planning-consultation"
      style={{
        fontFamily: CONFIG.typography.fontFamily.secondary,
        backgroundColor: CONFIG.colors.background.primary,
        color: CONFIG.colors.text.primary,
      }}
    >
      <Seo
        title={planningPageData.meta?.title}
        description={planningPageData.meta?.description}
        keywords={planningPageData.meta?.keywords}
      />
      <PublicHeader active="Event Planning" />
      <main>
        <section className="planning-hero">
          <div className="planning-hero-bg">
            <img
              src={planningPageData.hero.image || "/images/event-planning-hero.png"}
              alt="Event planner preparing a customer plan"
            />
            <div className="planning-hero-overlay" />
          </div>
          <div className="planning-hero-content">
            <nav className="planning-hero-breadcrumb">
              <a href="/">Home</a> / <span>Event planning</span>
            </nav>
            <span className="planning-hero-kicker">{planningPageData.hero.kicker}</span>
            <h1 className="planning-hero-title">{planningPageData.hero.title}</h1>
            <p className="planning-hero-subtitle">{planningPageData.hero.subtitle}</p>
            <div className="planning-hero-actions">
              <a href="/request-quote" className="planning-btn-primary">
                {planningPageData.hero.primaryCta || "Start your event brief"}
              </a>
              <a href="/contact" className="planning-btn-secondary">
                {planningPageData.hero.secondaryCta || "Book a consultation"}
              </a>
            </div>
            <div className="planning-consultation-card">
              <div className="planning-card-accent-bar" />
              <div className="planning-card-text">
                <span className="planning-card-duration">
                  {planningPageData.hero.consultationCard?.duration || "60-minute consultation"}
                </span>
                <div className="planning-card-price">
                  {planningPageData.hero.consultationCard?.price || "From $120"}
                </div>
                <span className="planning-card-note">
                  {planningPageData.hero.consultationCard?.note || "GST included - availability confirmed before booking"}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="planning-section support-choice">
          <header className="support-choice-header">
            <div>
              <span>{planningPageData.supportChoice?.kicker || "PLANNING SUPPORT"}</span>
              <h2>{planningPageData.supportChoice?.title || "Choose the support you need"}</h2>
              <p>{planningPageData.supportChoice?.subtitle}</p>
            </div>
            {planningPageData.supportChoice?.startBriefLink && (
              <a href="/request-quote" className="support-header-link">
                {planningPageData.supportChoice.startBriefLink}
              </a>
            )}
          </header>

          <div className="support-swipe-container" ref={scrollRef}>
            {(planningPageData.supportOptions || []).map((x: any) => {
              const isObj = typeof x === "object" && !Array.isArray(x);
              const title = isObj ? x.title : x[0];
              const desc = isObj ? x.description : x[1];
              const num = isObj ? x.id : "01";
              const priceTag = isObj ? x.priceTag : "Included with hire";
              const actionText = isObj ? x.actionText : "View service details →";
              const isSelected = support === title;

              return (
                <div
                  className={`support-card-btn ${isSelected ? "selected" : ""}`}
                  onClick={() => setSupport(title)}
                  key={title}
                >
                  <span className="support-badge">{num}</span>
                  <b>{title}</b>
                  <small>{desc}</small>
                  <div className="support-card-footer">
                    <span className="support-price-tag">{priceTag}</span>
                    <a href="/request-quote" className="support-action-link">
                      {actionText}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section className="planning-events">
          <div className="planning-section">
            <header>
              <span>{planningPageData.eventsWeHelp?.kicker || "EVENTS OF EVERY SHAPE"}</span>
              <h2>{planningPageData.eventsWeHelp?.title || "Events we can help with"}</h2>
              <p>
                {planningPageData.eventsWeHelp?.subtitle ||
                  "Planning support that adapts to your celebration, audience and venue."}
              </p>
            </header>
            <div className="planning-event-two-row-wrapper">
              <div className="planning-event-swipe-row">
                {eventHelp.slice(0, 4).map((x) => (
                  <a className="planning-event-card" href="/contact" key={x[0]}>
                    <img src={x[2]} alt={x[0]} />
                    <span>
                      <b>{x[0]}</b>
                      <small>{x[1]}</small>
                      <em>Plan this event →</em>
                    </span>
                  </a>
                ))}
              </div>
              <div className="planning-event-swipe-row">
                {eventHelp.slice(4).map((x) => (
                  <a className="planning-event-card" href="/contact" key={x[0]}>
                    <img src={x[2]} alt={x[0]} />
                    <span>
                      <b>{x[0]}</b>
                      <small>{x[1]}</small>
                      <em>Plan this event →</em>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="planning-section practical-team">
          <div>
            <span>ONE PRACTICAL TEAM</span>
            <h2>One team for the practical details</h2>
            <p>
              Use only the services your event needs. Your planner keeps the
              products, venue details and timing connected.
            </p>
            <ul>
              {[
                "Product selection & quantities",
                "Styling and colour direction",
                "Venue access review",
                "Delivery and collection plan",
                "Setup and pack-down timing",
                "Weather and contingency planning",
                "Supplier coordination",
                "Event-day support",
              ].map((x) => (
                <li key={x}>✓ {x}</li>
              ))}
            </ul>
            <a href="/contact">Discuss your event</a>
          </div>
          <div className="planning-collage">
            <img src="/images/hero-event.png" alt="Warm garden dining setup" />
            <img src="/images/warehouse-team.png" alt="Delivery team" />
            <img src="/images/chairs-product.png" alt="Prepared event chairs" />
          </div>
        </section>
        <section className="planning-process">
          <div className="planning-section">
            <span>A CLEAR, SUPPORTED PROCESS</span>
            <h2>A clear plan from first conversation to event day</h2>
            <div className="planning-process-swipe-container">
              {[
                ["01", "Share your event"],
                ["02", "Review the venue"],
                ["03", "Build the plan"],
                ["04", "Confirm every detail"],
                ["05", "Deliver the event"],
              ].map((x) => (
                <article key={x[0]}>
                  <i>{x[0]}</i>
                  <b>{x[1]}</b>
                  <p>Clear decisions, responsibilities and next steps at every stage.</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="planning-section pricing-support">
          <header>
            <span>CLEAR STARTING POINTS</span>
            <h2>Planning support that fits your event</h2>
            <p>Choose a focused consultation or a tailored planning scope.</p>
          </header>
          <div>
            <article>
              <span>EVENT CONSULTATION</span>
              <h3>$120</h3>
              <p>
                A focused session covering priorities, quantities, layout and next
                steps.
              </p>
              <ul>
                <li>60-minute consultation</li>
                <li>Practical recommendation summary</li>
                <li>Product and service shortlist</li>
              </ul>
              <a href="/contact">Book a consultation</a>
            </article>
            <article>
              <span>TAILORED EVENT PLAN</span>
              <h3>Tailored quote</h3>
              <p>For events needing a connected product, supplier and logistics plan.</p>
              <ul>
                <li>Venue and access planning</li>
                <li>Product and service recommendations</li>
                <li>Run sheet and supplier coordination</li>
              </ul>
              <a href="/contact">Contact the planning team</a>
            </article>
          </div>
        </section>
        <section className="planning-section meet-team">
          <header>
            <span>MEET YOUR PLANNING TEAM</span>
            <h2>Meet the people behind the plan</h2>
          </header>
          <div>
            <article>
              <img src="/images/warehouse-team.png" alt="Event planning consultant" />
              <span>
                <b>Your planning consultant</b>
                <small>Brief, layout and styling coordination</small>
                <a href="/contact">Meet the planning team →</a>
              </span>
            </article>
            <article>
              <img src="/images/hero-event.png" alt="Event operations team" />
              <span>
                <b>Your event operations team</b>
                <small>Products, delivery, setup and collection</small>
                <a href="/contact">How delivery works →</a>
              </span>
            </article>
          </div>
        </section>
        <section className="planning-thinking">
          <div className="planning-section">
            <header>
              <span>PLANNING INSIGHTS</span>
              <h2>See the thinking behind each event</h2>
            </header>
            <div className="planning-thinking-swipe-container">
              {[
                ["Weather-ready garden reception", "/images/hero-event.png"],
                ["Practical venue access plan", "/images/warehouse-team.png"],
                ["A coordinated dining layout", "/images/tableware-product.png"],
              ].map((x) => (
                <article key={x[0]}>
                  <img src={x[1]} alt={x[0]} />
                  <div>
                    <h3>{x[0]}</h3>
                    <p>
                      See the product, timing and logistics decisions that made the
                      event work.
                    </p>
                    <a href="/gallery">Read case study →</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="planning-section remembered">
          <div>
            <span>WHAT CUSTOMERS REMEMBER</span>
            <h2>Support customers remember</h2>
            <p>
              “The plan was calm, clear and practical. Every supplier knew the timing
              and the setup looked exactly as discussed.”
            </p>
            <b>Verified Melbourne event customer</b>
            <a href="/reviews">Read verified reviews →</a>
          </div>
          <img
            src="/images/marquee-product.png"
            alt="Completed marquee celebration"
          />
        </section>
        <section className="planning-cta">
          <div>
            <span>READY TO PLAN?</span>
            <h2>Let’s turn the details into a clear plan.</h2>
          </div>
          <a href="/contact">Contact our planning team</a>
          <a href="/request-quote">Request a quotation</a>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
