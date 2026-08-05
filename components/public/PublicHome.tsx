"use client";

import React, { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { eventTypes } from "@/lib/data";
import homeData from "@/data/pages/home.json";

export function PublicHome() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [faqOpen, setFaqOpen] = useState(0);

  return (
    <div className="public-site home-v4">
      <PublicHeader active="Home" />
      <main>
        {/* SECTION 1: HERO */}
        <section className="home-hero">
          <img src={homeData.hero.image} alt="Beautiful outdoor event setup" />
          <div className="home-hero-copy">
            <div className="eyebrow">{homeData.hero.kicker}</div>
            <h1>{homeData.hero.title}</h1>
            <p>{homeData.hero.subtitle}</p>
            <div className="hero-actions">
              <a className="public-cta" href={homeData.hero.primaryCta.href}>
                {homeData.hero.primaryCta.text}
              </a>
              <a className="hero-light" href={homeData.hero.secondaryCta.href}>
                {homeData.hero.secondaryCta.text}
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 2: FLOATING QUICK PLANNING CARD */}
        <section className="planning-search">
          <div className="search-title">
            <div>
              <b>{homeData.search.title}</b>
              <span>{homeData.search.subtitle}</span>
            </div>
            <a href={homeData.search.ctaHref}>{homeData.search.ctaText}</a>
          </div>
          <div className="search-fields home-availability-fields">
            <label>
              <span>EVENT TYPE</span>
              <select defaultValue={homeData.search.defaultEventType}>
                {eventTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label>
              <span>EVENT DATE</span>
              <input type="date" defaultValue={homeData.search.defaultEventDate} />
            </label>
            <label>
              <span>RETURN DATE</span>
              <input type="date" defaultValue={homeData.search.defaultReturnDate} />
            </label>
            <label>
              <span>LOCATION</span>
              <input defaultValue={homeData.search.defaultLocation} />
            </label>
            <label>
              <span>NUMBER OF GUESTS</span>
              <input type="number" min="1" defaultValue={homeData.search.defaultGuestCount} />
            </label>
            <a href={homeData.search.buttonHref}>{homeData.search.buttonText}</a>
          </div>
        </section>

        {/* SECTION 3: MINI BENEFIT BADGES */}
        <section className="mini-benefits">
          {homeData.miniBenefits.map((b) => (
            <span key={b.title}>
              <i>{b.icon}</i>
              <b>
                {b.title}
                <small>{b.subtitle}</small>
              </b>
            </span>
          ))}
        </section>

        {/* SECTION 4: BROWSE THE RANGE */}
        <section className="home-section warm">
          <div className="home-heading">
            <div>
              <div className="eyebrow">{homeData.browseRange.kicker}</div>
              <h2>{homeData.browseRange.title}</h2>
              <p>{homeData.browseRange.subtitle}</p>
            </div>
            <a href={homeData.browseRange.linkHref}>{homeData.browseRange.linkText}</a>
          </div>
          <div className="category-photo-grid">
            {homeData.browseRange.categories.map((cat) => (
              <a href={cat.href} key={cat.name}>
                <img src={cat.image} alt={cat.name} />
                <span>
                  {cat.name} <b>→</b>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 5: PLAN BY OCCASION */}
        <section className="home-section">
          <div className="home-heading">
            <div>
              <div className="eyebrow">{homeData.planByOccasion.kicker}</div>
              <h2>{homeData.planByOccasion.title}</h2>
              <p>{homeData.planByOccasion.subtitle}</p>
            </div>
            <a href={homeData.planByOccasion.linkHref}>{homeData.planByOccasion.linkText}</a>
          </div>
          <div className="occasion-grid">
            {homeData.planByOccasion.occasions.map((occ, i) => (
              <a className={i === 0 ? "occasion-main" : ""} href={occ.href} key={occ.name}>
                <img src={occ.image} alt={occ.name} />
                <span>{occ.name}</span>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 6: CUSTOMER FAVOURITES */}
        <section className="home-section cool">
          <div className="home-heading">
            <div>
              <div className="eyebrow">{homeData.customerFavourites.kicker}</div>
              <h2>{homeData.customerFavourites.title}</h2>
              <p>{homeData.customerFavourites.subtitle}</p>
            </div>
            <a href={homeData.customerFavourites.linkHref}>{homeData.customerFavourites.linkText}</a>
          </div>
          <div className="popular-grid">
            {homeData.customerFavourites.products.map((prod) => (
              <article key={prod.name}>
                <a href={prod.href}>
                  <img src={prod.image} alt={prod.name} />
                </a>
                <div>
                  <small>{prod.category}</small>
                  <h3>{prod.name}</h3>
                  <span>
                    {prod.stars} <em>{prod.rating}</em>
                  </span>
                  <b>{prod.price}</b>
                  <a href={prod.href}>＋</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 7: SERVICES THAT FIT YOUR EVENT */}
        <section className="home-section warm">
          <div className="home-heading">
            <div>
              <div className="eyebrow">{homeData.servicesFitYourEvent.kicker}</div>
              <h2>{homeData.servicesFitYourEvent.title}</h2>
              <p>{homeData.servicesFitYourEvent.subtitle}</p>
            </div>
            <a href={homeData.servicesFitYourEvent.linkHref}>{homeData.servicesFitYourEvent.linkText}</a>
          </div>
          <div className="service-grid">
            {homeData.servicesFitYourEvent.services.map((srv) => (
              <article key={srv.title}>
                <img src={srv.image} alt={srv.title} />
                <div>
                  <small>{srv.badge}</small>
                  <h3>{srv.title}</h3>
                  <p>{srv.description}</p>
                  <b>{srv.price}</b>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 8: SIMPLE FROM START TO FINISH */}
        <section className="home-section process">
          <div className="home-heading">
            <div>
              <div className="eyebrow">{homeData.processSteps.kicker}</div>
              <h2>{homeData.processSteps.title}</h2>
            </div>
          </div>
          <div>
            {homeData.processSteps.steps.map((step) => (
              <article key={step.number}>
                <i>{step.number}</i>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <a href={step.linkHref}>{step.linkText}</a>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 9: NEED A LITTLE GUIDANCE? */}
        <section className="help-split">
          <div>
            <div className="eyebrow">{homeData.needGuidance.kicker}</div>
            <h2>{homeData.needGuidance.title}</h2>
            <p>{homeData.needGuidance.description}</p>
            <div className="guidance-points">
              {homeData.needGuidance.points.map((point) => (
                <span key={point}>
                  <b>✓</b> {point}
                </span>
              ))}
            </div>
            <div className="guidance-actions">
              <a href={homeData.needGuidance.primaryCta.href}>{homeData.needGuidance.primaryCta.text}</a>
              <a href={homeData.needGuidance.secondaryCta.href}>{homeData.needGuidance.secondaryCta.text}</a>
            </div>
          </div>
          <img src={homeData.needGuidance.image} alt="SK Event Hire team helping a customer plan an event" />
        </section>

        {/* SECTION 10: REAL EVENT INSPIRATION */}
        <section className="home-section warm">
          <div className="home-heading">
            <div>
              <div className="eyebrow">{homeData.realEventInspiration.kicker}</div>
              <h2>{homeData.realEventInspiration.title}</h2>
              <p>{homeData.realEventInspiration.subtitle}</p>
            </div>
            <a href={homeData.realEventInspiration.linkHref}>{homeData.realEventInspiration.linkText}</a>
          </div>
          <div className="inspiration-grid">
            {homeData.realEventInspiration.items.map((item, i) => (
              <a className={i === 0 ? "inspiration-main" : ""} href={item.href} key={item.title}>
                <img src={item.image} alt={item.title} />
                <span>{item.title}</span>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 11: VERIFIED EVENT REVIEWS */}
        <section className="home-section testimonial">
          <div className="home-heading">
            <div>
              <div className="eyebrow">{homeData.verifiedReviews.kicker}</div>
              <h2>{homeData.verifiedReviews.title}</h2>
              <p>{homeData.verifiedReviews.subtitle}</p>
            </div>
          </div>
          <div className="testimonial-layout">
            <aside>
              <b>{homeData.verifiedReviews.averageRating}</b>
              <span>{homeData.verifiedReviews.stars}</span>
              <small>{homeData.verifiedReviews.ratingLabel}</small>
            </aside>
            <div className="review-slider">
              {homeData.verifiedReviews.reviews.map((review, i) => (
                <blockquote className={reviewIndex === i ? "active" : ""} key={review.name}>
                  <header>
                    <i aria-hidden="true">{review.initials}</i>
                    <div>
                      <b>{review.name}</b>
                      <small>{review.address}</small>
                      <em>{review.verifiedTag}</em>
                    </div>
                    <div className="review-rating">
                      <span>{homeData.verifiedReviews.stars}</span>
                      <b>{review.rating}</b>
                      <small>{review.count}</small>
                    </div>
                  </header>
                  <p>“{review.quote}”</p>
                  <footer>
                    <b>{review.event}</b>
                    <small>{review.date}</small>
                  </footer>
                </blockquote>
              ))}
              <nav>
                <button
                  aria-label="Previous review"
                  onClick={() =>
                    setReviewIndex((reviewIndex + homeData.verifiedReviews.reviews.length - 1) % homeData.verifiedReviews.reviews.length)
                  }
                >
                  ←
                </button>
                <span aria-live="polite">
                  {reviewIndex + 1} / {homeData.verifiedReviews.reviews.length}
                </span>
                <button
                  aria-label="Next review"
                  onClick={() => setReviewIndex((reviewIndex + 1) % homeData.verifiedReviews.reviews.length)}
                >
                  →
                </button>
              </nav>
            </div>
          </div>
        </section>

        {/* SECTION 12: DELIVERY & COLLECTION ACROSS VICTORIA */}
        <section className="service-area-home">
          <img src={homeData.serviceArea.image} alt="Event hire delivery team in Melbourne" />
          <div>
            <div className="eyebrow">{homeData.serviceArea.kicker}</div>
            <h2>{homeData.serviceArea.title}</h2>
            <p>{homeData.serviceArea.description}</p>
            <div className="area-search">
              <input placeholder={homeData.serviceArea.placeholder} />
              <a href={homeData.serviceArea.buttonHref}>{homeData.serviceArea.buttonText}</a>
            </div>
            <small>{homeData.serviceArea.note}</small>
          </div>
        </section>

        {/* SECTION 13: PLANNING TIPS & INSPIRATION */}
        <section className="home-section articles">
          <div className="home-heading">
            <div>
              <div className="eyebrow">{homeData.planningTips.kicker}</div>
              <h2>{homeData.planningTips.title}</h2>
            </div>
            <a href={homeData.planningTips.linkHref}>{homeData.planningTips.linkText}</a>
          </div>
          <div>
            {homeData.planningTips.articles.map((art) => (
              <article key={art.title}>
                <img src={art.image} alt={art.title} />
                <small>{art.tag}</small>
                <h3>{art.title}</h3>
                <a href={art.linkHref}>{art.linkText}</a>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 14: BEFORE YOU BOOK */}
        <section className="home-section faq">
          <div className="home-heading">
            <div>
              <div className="eyebrow">{homeData.faq.kicker}</div>
              <h2>{homeData.faq.title}</h2>
            </div>
            <a href={homeData.faq.linkHref}>{homeData.faq.linkText}</a>
          </div>
          <div>
            {homeData.faq.items.map((item, i) => (
              <div className={`faq-item ${faqOpen === i ? "open" : ""}`} key={item.question}>
                <button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}>
                  {item.question}
                  <span>{faqOpen === i ? "−" : "＋"}</span>
                </button>
                {faqOpen === i && <p>{item.answer}</p>}
              </div>
            ))}
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
