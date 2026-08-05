"use client";

import React, { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/common/Seo";
import { CONFIG } from "@/config/config";
import { genericPages, publicReviews } from "@/lib/data";
import { Field } from "@/components/common/CommonUI";
import planningPageData from "@/data/pages/planning.json";
import reviewsPageData from "@/data/pages/reviews.json";
import aboutPageData from "@/data/pages/about.json";

export function SitemapPage() {
  const groups: [string, [string, string][]][] = [
    [
      "Hire products",
      [
        ["Catalogue & filters", "/products"],
        ["Product comparison", "/compare"],
        ["Event collections", "/collections"],
        ["Hire packages", "/packages"],
        ["Hire basket", "/basket"],
      ],
    ],
    [
      "Plan & enquire",
      [
        ["Request a quotation", "/request-quote"],
        ["Event planning", "/planning"],
        ["Gallery & case studies", "/gallery"],
        ["Verified reviews", "/reviews"],
        ["Planning resources", "/blog"],
      ],
    ],
    [
      "Company",
      [
        ["About SK Event Hire", "/about"],
        ["Contact & service areas", "/contact"],
        ["Help centre", "/help"],
        ["Customer sign in", "/sign-in"],
      ],
    ],
    [
      "Policies",
      [
        ["Rental terms", "/rental-terms"],
        ["Payment policy", "/payment-policy"],
        ["Cancellation policy", "/cancellation-policy"],
        ["Privacy policy", "/privacy"],
      ],
    ],
  ];
  return (
    <div className="public-site">
      <PublicHeader />
      <main className="public-main">
        <section className="simple-hero">
          <div className="eyebrow">Public website directory</div>
          <h1>Sitemap</h1>
          <p>
            Find every public product, package, quotation, planning, company and
            support page.
          </p>
        </section>
        <section className="sitemap-grid">
          {groups.map((g) => (
            <article key={g[0]}>
              <h2>{g[0]}</h2>
              {g[1].map((x) => (
                <a href={x[1]} key={x[0]}>
                  {x[0]} <span>→</span>
                </a>
              ))}
            </article>
          ))}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

export function GenericPublicPage({ kind }: { kind: string }) {
  const p = (kind === "about" ? aboutPageData.about : genericPages[kind]) || genericPages.planning;

  const meta = kind === "about" ? aboutPageData.meta : undefined;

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
        title={meta?.title || p.title}
        description={meta?.description || p.text}
        keywords={meta?.keywords}
      />
      <PublicHeader active={kind === "about" ? "About" : ""} />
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
            {p.items.map((x, i) => (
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

export function EventPlanningConsultationPage() {
  const [support, setSupport] = useState("Full event plan");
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
          <img
            src="/images/warehouse-team.png"
            alt="Event planner preparing a customer plan"
          />
          <div>
            <span>{planningPageData.hero.kicker}</span>
            <h1>{planningPageData.hero.title}</h1>
            <p>{planningPageData.hero.subtitle}</p>
            <div>
              <a href="/contact">Contact our planning team</a>
              <a href="/request-quote">Request a quote</a>
            </div>
            <small>{planningPageData.hero.pricePill}</small>
          </div>
        </section>

        <section className="planning-section support-choice">
          <header>
            <span>{planningPageData.supportChoice.kicker}</span>
            <h2>{planningPageData.supportChoice.title}</h2>
            <p>{planningPageData.supportChoice.subtitle}</p>
          </header>

          <div>
            {supportOptions.map((x, i) => (
              <button
                type="button"
                className={support === x[0] ? "selected" : ""}
                onClick={() => setSupport(x[0])}
                key={x[0]}
              >
                <i>{["◉", "✦", "⌖", "◎", "✓"][i]}</i>
                <b>{x[0]}</b>
                <small>{x[1]}</small>
                <em>{support === x[0] ? "Selected" : "Choose support →"}</em>
              </button>
            ))}
          </div>
        </section>
        <section className="planning-events">
          <div className="planning-section">
            <header>
              <span>EVENTS WE SUPPORT</span>
              <h2>Events we can help with</h2>
              <p>
                Every plan is shaped around the venue, guest experience, timing and
                practical requirements.
              </p>
            </header>
            <div className="planning-event-grid">
              {eventHelp.map((x, i) => (
                <a
                  className={i === 0 ? "large" : ""}
                  href="/contact"
                  key={x[0]}
                >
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
            <div>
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
            <div>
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

export function ReviewsRatingsPage() {
  const [event, setEvent] = useState("All events");
  const [rating, setRating] = useState("All ratings");
  const [submitted, setSubmitted] = useState(false);
  const visible = publicReviews.filter(
    (r) =>
      (event === "All events" || r.event === event) &&
      (rating === "All ratings" || r.rating === Number(rating))
  );
  return (
    <div className="public-site reviews-page">
      <PublicHeader />
      <main>
        <section className="reviews-hero">
          <div>
            <span>{reviewsPageData.hero.kicker}</span>
            <h1>{reviewsPageData.hero.title}</h1>
            <p>{reviewsPageData.hero.subtitle}</p>

            <div>
              <a href="#review-form">Share your experience</a>
              <a href="#review-list">Write a review</a>
            </div>
            <small>✓ Every published review is linked to a completed hire</small>
          </div>
          <figure>
            <img
              src="/images/hero-event.png"
              alt="Beautiful marquee wedding reception"
            />
            <figcaption>
              ★★★★★ 4.8 out of 5<br />
              <small>Based on verified event hires</small>
            </figcaption>
          </figure>
        </section>
        <section className="review-summary editorial-section">
          <span>AT A GLANCE</span>
          <h2>Reviews from real SK Event Hire bookings</h2>
          <p>
            Only customers connected to completed bookings can submit verified event
            feedback.
          </p>
          <div>
            <strong>
              4.8<small>out of 5<br />★★★★★</small>
            </strong>
            <div className="rating-bars">
              {[
                [5, 78],
                [4, 16],
                [3, 4],
                [2, 1],
                [1, 1],
              ].map((x) => (
                <label key={x[0]}>
                  {x[0]} ★{" "}
                  <i>
                    <b style={{ width: `${x[1]}%` }} />
                  </i>
                  <em>{x[1]}%</em>
                </label>
              ))}
            </div>
          </div>
          <nav>
            {[
              "Hire experience",
              "Delivery & setup",
              "Product quality",
              "Customer care",
              "Value",
            ].map((x) => (
              <a href="#review-list" key={x}>
                {x}
              </a>
            ))}
          </nav>
        </section>
        <section id="review-list" className="editorial-section review-browser">
          <span>FIND THE RIGHT FEEDBACK</span>
          <h2>Find relevant reviews</h2>
          <div className="review-filters">
            <label>
              Event type
              <select value={event} onChange={(e) => setEvent(e.target.value)}>
                <option>All events</option>
                <option>Wedding</option>
                <option>Corporate</option>
                <option>Birthday</option>
              </select>
            </label>
            <label>
              Rating
              <select value={rating} onChange={(e) => setRating(e.target.value)}>
                <option>All ratings</option>
                <option value="5">5 stars</option>
                <option value="4">4 stars</option>
              </select>
            </label>
            <label>
              Service
              <select>
                <option>All services</option>
                <option>Delivery & setup</option>
                <option>Product hire</option>
              </select>
            </label>
            <label>
              Sort by
              <select>
                <option>Most helpful</option>
                <option>Newest</option>
                <option>Highest rated</option>
              </select>
            </label>
          </div>
          <div className="review-count">
            {visible.length} verified reviews{" "}
            <button
              onClick={() => {
                setEvent("All events");
                setRating("All ratings");
              }}
            >
              Clear filters
            </button>
          </div>
          {visible.map((r) => (
            <article className="verified-review" key={r.title}>
              <header>
                <i>{r.name[0]}</i>
                <span>
                  <b>{r.name}</b>
                  <small>✓ Verified booking · {r.location}</small>
                </span>
                <strong>{"★".repeat(r.rating)}</strong>
              </header>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <img src={r.image} alt={r.title} />
              <aside>
                <b>{r.product}</b>
                <span>Products and service used for this event</span>
                <a href="/products">View hire products →</a>
              </aside>
              <footer>
                Helpful? <button>Yes</button>
                <button>Report</button>
                <time>Published July 2026</time>
              </footer>
            </article>
          ))}
          {!visible.length && (
            <div className="empty-reviews">
              <h3>No reviews match these filters.</h3>
              <p>Clear one or more filters to see verified event feedback.</p>
              <button
                onClick={() => {
                  setEvent("All events");
                  setRating("All ratings");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
        <section className="review-filter-empty">
          <div>⌕</div>
          <span>
            <small>FILTERED RESULT</small>
            <h2>No reviews match these filters.</h2>
            <p>Try another event type, service or rating.</p>
          </span>
          <a href="#review-list">Clear filters</a>
        </section>
        <section className="post-event editorial-section">
          <div>
            <span>YOUR COMPLETED EVENT</span>
            <h2>How did your event hire go?</h2>
            <p>
              Your verified booking is ready for feedback. Reviews help future
              customers plan with confidence.
            </p>
            <b>SK-260611-084 · Wedding reception</b>
            <a href="#review-form">Share your review →</a>
          </div>
          <img
            src="/images/tableware-product.png"
            alt="Dining setup from completed event"
          />
          <aside>
            <img src="/images/lighting-product.png" alt="Event lighting" />
            <b>Your hire included</b>
            <small>Chairs · tables · lighting · delivery and setup</small>
          </aside>
        </section>
        <section id="review-form" className="review-form-wrap">
          <div className="editorial-section">
            <header>
              <span>SHARE YOUR EXPERIENCE</span>
              <h2>Tell us about your experience</h2>
              <p>
                Your feedback is connected to your completed booking and reviewed
                before publication.
              </p>
            </header>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
                setTimeout(
                  () =>
                    document
                      .getElementById("review-thanks")
                      ?.scrollIntoView({ behavior: "smooth" }),
                  50
                );
              }}
            >
              <section>
                <h3>
                  <i>1</i> Rate your experience
                </h3>
                <div className="rating-grid">
                  {[
                    "Overall rating",
                    "Delivery & setup",
                    "Product quality",
                    "Customer care",
                    "Communication",
                    "Value for money",
                  ].map((x) => (
                    <label key={x}>
                      <span>{x}</span>
                      <b>★★★★★</b>
                    </label>
                  ))}
                </div>
              </section>
              <section>
                <h3>
                  <i>2</i> Share the helpful details
                </h3>
                <label>
                  Review title
                  <input defaultValue="Beautiful products and a very organised team" />
                </label>
                <label>
                  Tell us about your event
                  <textarea defaultValue="The products arrived clean and beautifully presented. Delivery and collection were both on time, and the team answered every question clearly." />
                </label>
                <label>
                  What stood out most?
                  <textarea defaultValue="The care taken with setup and the quality of the furniture." />
                </label>
                <div className="form-grid">
                  <Field label="Event type" value="Wedding reception" />
                  <Field label="Suburb / venue" value="Richmond VIC" />
                </div>
              </section>
              <section>
                <h3>
                  <i>3</i> Add event photos <small>Optional</small>
                </h3>
                <div className="photo-upload">
                  ⇧<b>Drop photos here</b>
                  <span>JPG or PNG · up to 10MB each</span>
                  <button type="button">Choose photos</button>
                </div>
                <div className="upload-previews">
                  <img src="/images/hero-event.png" alt="Uploaded event photo" />
                  <img
                    src="/images/tableware-product.png"
                    alt="Uploaded table setting"
                  />
                </div>
              </section>
              <section>
                <h3>
                  <i>4</i> Before you submit
                </h3>
                <label className="check">
                  <input type="checkbox" defaultChecked /> I confirm this review
                  reflects my genuine experience.
                </label>
                <label className="check">
                  <input type="checkbox" defaultChecked /> SK Event Hire may publish
                  my first name, initial and event photos.
                </label>
                <div className="privacy-note">
                  Your address, phone number, email and booking value are never
                  displayed publicly.
                </div>
                <footer>
                  <span>Your review will be checked before publication.</span>
                  <button>Submit review →</button>
                </footer>
              </section>
            </form>
          </div>
        </section>
        <section
          id="review-thanks"
          className={`review-thanks ${submitted ? "show" : ""}`}
        >
          <i>✓</i>
          <div>
            <span>REVIEW RECEIVED</span>
            <h2>Thank you for your feedback.</h2>
            <p>
              Your review is being checked against booking SK-260611-084. We’ll let
              you know when it is published.
            </p>
            <a href="/reviews-account">View my reviews</a>
            <a href="/gallery">See event inspiration</a>
          </div>
          <aside>
            <b>What happens next?</b>
            <p>
              Verification usually takes one to two business days. You can update photo
              consent from your account.
            </p>
          </aside>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

export function PublicQuotePage({ done = false }: { done?: boolean }) {
  if (done)
    return (
      <div className="public-site">
        <PublicHeader />
        <main>
          <section className="public-result">
            <i>✓</i>
            <div className="eyebrow">Quotation request QR-260731-184</div>
            <h1>Your request is with our event team.</h1>
            <p>
              We will check date-range stock, logistics and pricing before sending a
              versioned quotation. Nothing has been reserved and no payment has been
              taken.
            </p>
            <div>
              <span>
                <b>Response target</b>Within 1 business day
              </span>
              <span>
                <b>Event date</b>14 November 2026
              </span>
              <span>
                <b>Contact</b>Email and SMS
              </span>
            </div>
            <a className="public-cta" href="/">
              Return to homepage
            </a>
          </section>
        </main>
        <PublicFooter />
      </div>
    );
  return (
    <div className="public-site">
      <PublicHeader />
      <main>
        <section className="simple-hero compact-hero">
          <div className="eyebrow">Public quotation request</div>
          <h1>Tell us what the event needs.</h1>
          <p>
            A clear, no-payment request covering products, timing, venue access and
            fulfilment.
          </p>
        </section>
        <section className="quote-entry">
          <div className="quote-stepper">
            {[
              "Event",
              "Dates",
              "Venue",
              "Products",
              "Logistics",
              "Contact",
              "Review",
            ].map((x, i) => (
              <span className={i === 0 ? "active" : ""} key={x}>
                <b>{i + 1}</b>
                {x}
              </span>
            ))}
          </div>
          <form>
            <h2>Event overview</h2>
            <div className="form-grid">
              <Field label="Event type" value="Wedding reception" />
              <Field label="Guest count" value="80" />
              <Field label="Event date" value="14 November 2026" />
              <Field label="Venue suburb / postcode" value="Richmond VIC 3121" />
              <Field
                wide
                label="Products or package"
                value="Bentwood seating, timber dining tables, tableware and festoon lighting"
              />
              <Field
                wide
                area
                label="Event notes"
                value="Garden ceremony followed by an indoor reception. Rear loading access is available."
              />
            </div>
            <div className="quote-notice">
              <b>Quotation only</b>
              <p>
                Submitting does not reserve stock or create a booking. We confirm
                availability, logistics, GST and the final price first.
              </p>
            </div>
            <div className="quote-buttons">
              <a className="outline-cta" href="/basket">
                Back to basket
              </a>
              <a className="public-cta" href="/quote-submitted">
                Review & submit request
              </a>
            </div>
          </form>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

export function LegalPage({ kind }: { kind: string }) {
  const map: Record<string, [string, string, string]> = {
    "rental-terms": [
      "Rental Terms & Conditions",
      "Standard equipment hire agreement",
      "These terms govern all event equipment rentals, delivery services, customer collections, security bonds and hire obligations with SK Event Hire.",
    ],
    "payment-policy": [
      "Payment & Deposit Policy",
      "Payment schedules, bonds and receipts",
      "Details regarding deposit requirements, final balance due dates, approved payment methods, bank transfers and security bond releases.",
    ],
    privacy: [
      "Privacy Policy",
      "How we collect and protect your data",
      "We respect your privacy and only use personal information to fulfill quotations, bookings, logistics updates and customer service requests.",
    ],
    "cancellation-policy": [
      "Cancellation & Refund Policy",
      "Changing or cancelling a booking",
      "Understand notice periods, cancellation fee tiers, non-refundable custom items and refund processing timelines.",
    ],
  };
  const d = map[kind] || map["rental-terms"];
  return (
    <div className="public-site">
      <PublicHeader />
      <main className="public-main">
        <section className="simple-hero">
          <div className="eyebrow">Legal & Operations</div>
          <h1>{d[0]}</h1>
          <p>{d[2]}</p>
        </section>
        <section className="public-section legal-content">
          <article className="legal-article">
            <h2>1. Introduction</h2>
            <p>
              This agreement applies to all equipment, furniture, marquees, lighting
              and accessories supplied by SK Event Hire for event use across
              Victoria.
            </p>
            <h2>2. Quotations and Booking Confirmation</h2>
            <p>
              Quotations are valid for 7 business days unless specified otherwise.
              Stock is only allocated once the requested deposit is received and
              confirmed by our operations team.
            </p>
            <h2>3. Delivery, Setup and Access</h2>
            <p>
              Customers must ensure clear, safe and uninterrupted access to the venue.
              Any delays, stairs or long carries not disclosed during quotation may
              incur additional labour charges.
            </p>
            <h2>4. Care, Bond and Returns</h2>
            <p>
              Equipment must be kept clean, dry and undamaged throughout the hire
              period. Security bonds are refunded within 3–5 business days following
              post-hire warehouse inspection.
            </p>
          </article>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
