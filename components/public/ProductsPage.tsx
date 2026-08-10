"use client";

import React, { useState, useRef } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { hireProducts, categories, eventTypes } from "@/lib/data";
import productsData from "@/data/pages/products.json";

export function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [availableOnly, setAvailableOnly] = useState(true);
  const [eventType, setEventType] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("recommended");
  const [maxPrice, setMaxPrice] = useState(3000);
  const [page, setPage] = useState(1);
  const [eventDate, setEventDate] = useState("2026-09-12");
  const [returnDate, setReturnDate] = useState("2026-09-14");
  const [postcode, setPostcode] = useState("3000");
  const [guestCount, setGuestCount] = useState(80);
  const categoryRail = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, start: 0, left: 0 });
  const [availability, setAvailability] = useState(
    "Set your dates, postcode and guest count, then check availability."
  );
  const baseListing = [...hireProducts];
  const listing = baseListing
    .filter((p) => {
      const matchesQuery = `${p.name} ${p.category} ${p.summary}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      const eventCategoryMap: Record<string, string[]> = {
        "Wedding or engagement": [
          "Chairs",
          "Tables",
          "Marquees",
          "Lighting",
          "Tableware",
          "Décor",
          "Flooring & staging",
          "Lounge & bar",
        ],
        "Birthday or private party": [
          "Chairs",
          "Tables",
          "Lighting",
          "Décor",
          "Lounge & bar",
        ],
        "Corporate event": [
          "Chairs",
          "Tables",
          "Lighting",
          "Flooring & staging",
          "Lounge & bar",
        ],
        "Outdoor garden party": [
          "Chairs",
          "Tables",
          "Marquees",
          "Lighting",
          "Lounge & bar",
        ],
      };
      const matchesEvent =
        eventType === "All" || eventCategoryMap[eventType]?.includes(p.category);
      const numericPrice = Number(p.price.replace(/[^0-9.]/g, "")) || 0;
      return matchesQuery && matchesCategory && matchesEvent && numericPrice <= maxPrice;
    })
    .sort((a, b) =>
      sort === "az"
        ? a.name.localeCompare(b.name)
        : sort === "za"
        ? b.name.localeCompare(a.name)
        : sort === "low"
        ? parseFloat(a.price.replace(/[^0-9.]/g, "")) -
          parseFloat(b.price.replace(/[^0-9.]/g, ""))
        : sort === "high"
        ? parseFloat(b.price.replace(/[^0-9.]/g, "")) -
          parseFloat(a.price.replace(/[^0-9.]/g, ""))
        : sort === "new"
        ? b.slug.localeCompare(a.slug)
        : 0
    );
  const pageSize = 8;
  const pageCount = Math.max(1, Math.ceil(listing.length / pageSize));
  const visibleProducts = listing.slice((page - 1) * pageSize, page * pageSize);
  const goToPage = (next: number) => {
    setPage(Math.min(pageCount, Math.max(1, next)));
    document
      .querySelector(".results-head")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setAvailableOnly(false);
    setEventType("All");
    setMaxPrice(3000);
    setPage(1);
  };
  const featuredProduct = hireProducts.find((x) => x.slug === "white-tiffany-chair") || hireProducts[0];
  const gallery = [
    featuredProduct.image,
    "/images/hero-event.png",
    "/images/warehouse-team.png",
    "/images/tables-product.png",
    "/images/lighting-product.png",
    "/images/decor-product.png",
  ];

  const [heroThumb, setHeroThumb] = useState(0);
  const [heroIsSaved, setHeroIsSaved] = useState(false);
  const [heroZoomed, setHeroZoomed] = useState(false);
  const [heroFrameFinish, setHeroFrameFinish] = useState("");
  const [heroSeatCushion, setHeroSeatCushion] = useState("");
  const [heroQuantity, setHeroQuantity] = useState(40);
  const [heroCheckedAvail, setHeroCheckedAvail] = useState(true);

  const heroDayMs = 24 * 60 * 60 * 1000;
  const heroRentalDays = Math.max(
    1,
    Math.ceil(
      (new Date(`${returnDate}T00:00:00`).getTime() -
        new Date(`${eventDate}T00:00:00`).getTime()) /
        heroDayMs
    )
  );

  const heroBasePrice = 5.50;
  const heroFinishExtra = heroFrameFinish === "Gold" ? 3.00 : heroFrameFinish === "Black" ? 1.50 : 0;
  const heroCushionExtra = heroSeatCushion === "Black" ? 0.50 : 0;
  const heroUnitRate = heroBasePrice + heroFinishExtra + heroCushionExtra;
  const heroSubtotal = heroUnitRate * heroQuantity * heroRentalDays;

  const [activeTab, setActiveTab] = useState("overview");

  const [comparedItems, setComparedItems] = useState<string[]>([]);
  const toggleCompare = (itemSlug: string) => {
    if (comparedItems.includes(itemSlug)) {
      setComparedItems(comparedItems.filter((s) => s !== itemSlug));
    } else if (comparedItems.length < 4) {
      setComparedItems([...comparedItems, itemSlug]);
    }
  };

  const compareProducts = [
    { slug: "white-tiffany-chair", name: "White Tiffany Chair", image: featuredProduct.image, price: "$5.50", material: "Painted timber", weight: "4.2 kg", style: "Classic wedding", suitability: "Indoor / outdoor" },
    { slug: "gold-chiavari-chair", name: "Gold Chiavari Chair", image: "/images/hero-event.png", price: "$8.50", material: "Metal", weight: "5.1 kg", style: "Formal & premium", suitability: "Indoor / covered" },
    { slug: "black-bentwood-chair", name: "Black Bentwood Chair", image: "/images/warehouse-team.png", price: "$7.00", material: "Timber", weight: "4.8 kg", style: "Modern dining", suitability: "Indoor / covered" },
    { slug: "white-folding-chair", name: "White Folding Chair", image: "/images/tables-product.png", price: "$4.25", material: "Resin & steel", weight: "4.5 kg", style: "Practical casual", suitability: "Indoor / outdoor" },
  ];

  const relatedProducts = [
    { name: "1.8m Trestle Table", price: "$17.00", image: "/images/tables-product.png" },
    { name: "1.8m Round Banquet Table", price: "$39.00", image: "/images/hero-event.png" },
    { name: "White Cocktail Table", price: "$22.00", image: featuredProduct.image },
    { name: "Rustic Timber Dining Table", price: "$89.00", image: "/images/warehouse-team.png" },
  ];

  const recentlyViewed = [
    { name: "Gold Chiavari Chair", price: "$8.50 per event", image: "/images/hero-event.png" },
    { name: "Black Bentwood Chair", price: "$7.00 per event", image: "/images/warehouse-team.png" },
    { name: "White Folding Chair", price: "$4.25 per event", image: "/images/tables-product.png" },
  ];

  return (
    <div className="public-site approved-catalogue product-detail-page-v4">
      <PublicHeader active="Hire Products" />
      <main>
        {/* Breadcrumb strip matching target design screenshot */}
        <div className="pd-breadcrumb-strip">
          <div className="pd-breadcrumb-inner">
            <nav className="pd-breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="sep">/</span>
              <a href="/products">Hire Products</a>
              <span className="sep">/</span>
              <a href={`/products#${featuredProduct.category}`}>{featuredProduct.category}</a>
              <span className="sep">/</span>
              <strong className="current">{featuredProduct.name}</strong>
            </nav>
            <a href="/products#Seating" className="pd-back-link">
              ← Back to {featuredProduct.category.toLowerCase()}
            </a>
          </div>
        </div>

        {/* Top Product Hero Layout matching target design screenshot */}
        <section className="pd-hero-container">
          <div className="pd-hero-inner">
            {/* Gallery Column */}
            <div className="pd-gallery-col">
              <div className="pd-gallery-wrapper">
                <div className="pd-thumb-list">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      className={`pd-thumb-btn ${heroThumb === idx ? "active" : ""}`}
                      onClick={() => setHeroThumb(idx)}
                      aria-label={`View image ${idx + 1}`}
                    >
                      <img src={imgUrl} alt={`${featuredProduct.name} view ${idx + 1}`} />
                    </button>
                  ))}
                </div>

                <div className="pd-main-stage">
                  <img
                    src={gallery[heroThumb]}
                    alt={featuredProduct.name}
                    className={`pd-main-img ${heroZoomed ? "is-zoomed" : ""}`}
                  />
                  <button
                    className={`pd-fav-heart-btn ${heroIsSaved ? "is-active" : ""}`}
                    onClick={() => setHeroIsSaved(!heroIsSaved)}
                    aria-label="Save item"
                  >
                    {heroIsSaved ? "♥" : "♡"}
                  </button>
                  <div className="pd-slide-badge">
                    {heroThumb + 1} / {gallery.length}
                  </div>
                  <button
                    className="pd-zoom-btn"
                    onClick={() => setHeroZoomed(!heroZoomed)}
                  >
                    🔍 Zoom
                  </button>
                </div>
              </div>

              <div className="pd-gallery-bottom-links">
                <a href="#overview" className="pd-icon-link">
                  📐 View dimensions
                </a>
                <a href="#overview" className="pd-icon-link">
                  🎬 Product video
                </a>
              </div>
            </div>

            {/* Config & Booking Column */}
            <div className="pd-config-col">
              <div className="pd-badge-row">
                <span className="pd-tag-popular">POPULAR</span>
                <span className="pd-tag-available">● AVAILABLE FOR YOUR DATES</span>
              </div>

              <div className="pd-category-kicker">SEATING • WEDDINGS & CELEBRATIONS</div>
              <h1 className="pd-title">{featuredProduct.name}</h1>

              <div className="pd-meta-row">
                <span className="pd-sku">SKU SK-SEAT-TIF-WHT</span>
                <span className="pd-stars">★ 4.9 <small>from 42 verified bookings</small></span>
              </div>

              <p className="pd-description">
                A timeless white event chair with a comfortable padded seat. A polished choice for ceremonies, receptions, dining and elegant celebrations.
              </p>

              {/* Frame finish selector */}
              <div className="pd-option-group">
                <div className="pd-option-header">
                  <span>Frame finish</span>
                  <strong className="pd-option-selected">{heroFrameFinish}</strong>
                </div>
                <div className="pd-radio-pills">
                  {[
                    { label: "Classic white", extra: "" },
                    { label: "Gold", extra: "+$3.00" },
                    { label: "Black", extra: "+$1.50" },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      className={`pd-pill-btn ${heroFrameFinish === opt.label ? "active" : ""}`}
                      onClick={() => setHeroFrameFinish(opt.label)}
                    >
                      <span className="pd-radio-dot" />
                      <b>{opt.label}</b>
                      {opt.extra && <small>{opt.extra}</small>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Seat cushion selector */}
              <div className="pd-option-group">
                <div className="pd-option-header">
                  <span>Seat cushion</span>
                  <strong className="pd-option-selected">{heroSeatCushion}</strong>
                </div>
                <div className="pd-radio-pills">
                  {[
                    { label: "White", extra: "" },
                    { label: "Ivory", extra: "" },
                    { label: "Black", extra: "+$0.50" },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      className={`pd-pill-btn ${heroSeatCushion === opt.label ? "active" : ""}`}
                      onClick={() => setHeroSeatCushion(opt.label)}
                    >
                      <b>{opt.label}</b>
                      {opt.extra && <small>{opt.extra}</small>}
                    </button>
                  ))}
                </div>
              </div>

              {/* "When do you need it?" Card matching Screenshot */}
              <div className="pd-date-card">
                <h3>When do you need it?</h3>
                <div className="pd-date-grid">
                  <div className="pd-date-field">
                    <label>Event / start date</label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                    />
                  </div>
                  <div className="pd-date-field">
                    <label>Return date</label>
                    <input
                      type="date"
                      min={eventDate}
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="pd-qty-row">
                  <div className="pd-qty-field">
                    <label>Quantity</label>
                    <div className="pd-qty-controls">
                      <button onClick={() => setHeroQuantity(Math.max(1, heroQuantity - 10))}>−</button>
                      <input
                        type="number"
                        value={heroQuantity}
                        onChange={(e) => setHeroQuantity(Math.max(1, Number(e.target.value) || 1))}
                      />
                      <button onClick={() => setHeroQuantity(heroQuantity + 10)}>+</button>
                    </div>
                  </div>
                  <div className="pd-avail-info">
                    <b>120 available</b>
                    <small>Hired in multiples of 10</small>
                  </div>
                </div>

                <button
                  className="pd-btn-check-avail"
                  onClick={() => setHeroCheckedAvail(true)}
                >
                  Check availability
                </button>
              </div>

              {/* Estimated hire price Card matching Screenshot */}
              <div className="pd-price-card">
                <div className="pd-price-card-header">
                  <span className="pd-price-label">Estimated hire price</span>
                  <div className="pd-price-amount-wrap">
                    <b className="pd-price-big">${heroSubtotal.toFixed(2)}</b>
                    <small className="pd-gst-note">GST included</small>
                  </div>
                </div>

                <div className="pd-price-calc-note">
                  ${heroUnitRate.toFixed(2)} per chair × {heroQuantity} chairs × {heroRentalDays} days
                </div>

                <div className="pd-breakdown-table">
                  <div className="pd-bd-row">
                    <span>Rental subtotal</span>
                    <b>${heroSubtotal.toFixed(2)}</b>
                  </div>
                  <div className="pd-bd-row">
                    <span>Delivery, setup & bond</span>
                    <span className="pd-later">Calculated later</span>
                  </div>
                </div>

                <div className="pd-alert-strip">
                  📋 Availability and final pricing are confirmed when your booking is approved.
                </div>

                <div className="pd-cta-group">
                  <a href="/basket" className="pd-btn-primary">
                    Add to quote
                  </a>
                  <a href="/create-quote-01" className="pd-btn-secondary">
                    Request booking
                  </a>
                </div>

                <div className="pd-bottom-actions">
                  <button onClick={() => setHeroIsSaved(!heroIsSaved)} className="pd-action-text-btn">
                    {heroIsSaved ? "♥ Item saved" : "♡ Save item"}
                  </button>
                  <a href="/contact" className="pd-action-text-btn">
                    💬 Ask a question
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Tab Navigation Bar matching 2nd image */}
        <div className="pd-tabs-wrapper">
          <div className="pd-tabs-inner">
            {[
              { id: "overview", label: "Overview" },
              { id: "included", label: "What's included" },
              { id: "delivery", label: "Delivery & setup" },
              { id: "safety", label: "Safety" },
              { id: "reviews", label: "Reviews" },
              { id: "compare", label: "Compare" },
            ].map((tab) => (
              <button
                key={tab.id}
                className={`pd-tab-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  document.getElementById(tab.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Section 1: At a glance Specs matching 2nd image */}
        <section className="pd-section" id="overview">
          <div className="pd-section-inner">
            <div className="pd-section-kicker">PRODUCT SPECIFICATIONS</div>
            <h2 className="pd-section-heading">At a glance</h2>
            <p className="pd-section-sub">
              Important dimensions and practical details for planning your layout.
            </p>

            <div className="pd-spec-grid">
              {[
                { icon: "↔", label: "Overall width", val: "40 cm" },
                { icon: "↕", label: "Overall height", val: "92 cm" },
                { icon: "🛋", label: "Seat height", val: "45 cm" },
                { icon: "🪑", label: "Seat size", val: "38 x 38 cm" },
                { icon: "◇", label: "Material", val: "Painted timber" },
                { icon: "⚖", label: "Weight", val: "4.2 kg" },
                { icon: "🏠", label: "Best for", val: "Indoor / outdoor" },
                { icon: "▦", label: "Setup footprint", val: "0.16 m²" },
              ].map((spec, i) => (
                <div key={i} className="pd-spec-card">
                  <span className="pd-spec-icon">{spec.icon}</span>
                  <div className="pd-spec-info">
                    <small>{spec.label}</small>
                    <b>{spec.val}</b>
                  </div>
                </div>
              ))}
            </div>

            <div className="pd-venue-card">
              <div className="pd-venue-img-wrap">
                <img src={featuredProduct.image} alt="Venue layout dimension diagram" />
              </div>
              <div className="pd-venue-content">
                <h3>Check your venue layout</h3>
                <p>
                  Allow comfortable space behind each chair and keep venue walkways, exits and accessible paths clear.
                </p>
                <button className="pd-btn-guide">Download dimension guide</button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Included with your hire matching 2nd image */}
        <section className="pd-section" id="included">
          <div className="pd-section-inner">
            <div className="pd-split-container">
              <div className="pd-split-text">
                <div className="pd-section-kicker">YOUR HIRE INCLUDES</div>
                <h2 className="pd-section-heading">Included with your hire</h2>
                <ul className="pd-check-list">
                  <li><span className="pd-check-icon">✓</span> White Tiffany chair frame</li>
                  <li><span className="pd-check-icon">✓</span> Selected padded seat cushion</li>
                  <li><span className="pd-check-icon">✓</span> Professional cleaning before hire</li>
                  <li><span className="pd-check-icon">✓</span> Protective transport and handling</li>
                </ul>
                <p className="pd-footnote">
                  Chair sashes, aisle decorations and setup placement are optional extras.
                </p>
              </div>
              <div className="pd-split-image-wrap">
                <img src={featuredProduct.image} alt="Included with hire close up detail" />
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Delivery & Collection matching 2nd image */}
        <section className="pd-section" id="delivery">
          <div className="pd-section-inner">
            <div className="pd-split-container">
              <div className="pd-split-image-wrap">
                <img src="/images/warehouse-team.png" alt="Delivery van and event logistics team" />
              </div>
              <div className="pd-split-text">
                <div className="pd-section-kicker">DELIVERY & COLLECTION</div>
                <h2 className="pd-section-heading">How it gets to your event</h2>
                <div className="pd-delivery-table">
                  <div className="pd-del-row">
                    <b>Delivery</b>
                    <span>Available across Melbourne. Pricing depends on distance, access and order size.</span>
                  </div>
                  <div className="pd-del-row">
                    <b>Customer pickup</b>
                    <span>Available by confirmed appointment for suitable vehicles.</span>
                  </div>
                  <div className="pd-del-row">
                    <b>Setup</b>
                    <span>Optional placement service. Venue layout and access must be confirmed.</span>
                  </div>
                  <div className="pd-del-row">
                    <b>Minimum order</b>
                    <span>Applies to delivered orders and is confirmed in your quote.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Use it safely Dark Navy Band matching 3rd image */}
        <section className="pd-section" id="safety">
          <div className="pd-section-inner">
            <div className="pd-safety-banner">
              <div className="pd-safety-intro">
                <div className="pd-safety-kicker">CARE & RESPONSIBILITY</div>
                <h2>Use it safely</h2>
                <p>Simple handling and venue checks help protect guests and equipment.</p>
              </div>
              <div className="pd-safety-rules">
                <div className="pd-rule-item">
                  <b>01 Level surface</b>
                  <span>Place chairs on a stable, level floor and keep legs fully supported.</span>
                </div>
                <div className="pd-rule-item">
                  <b>02 Weather awareness</b>
                  <span>Move timber chairs undercover during rain or severe weather.</span>
                </div>
                <div className="pd-rule-item">
                  <b>03 Safe use</b>
                  <span>Do not stand on chairs, exceed normal seating use or alter the frame.</span>
                </div>
                <div className="pd-rule-item">
                  <b>04 Return condition</b>
                  <span>Keep chairs dry and ready for collection in the agreed location.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: What customers say Reviews matching 3rd image */}
        <section className="pd-section" id="reviews">
          <div className="pd-section-inner">
            <div className="pd-section-kicker">VERIFIED BOOKING FEEDBACK</div>
            <h2 className="pd-section-heading">What customers say</h2>

            <div className="pd-reviews-layout">
              <div className="pd-rating-card">
                <b className="pd-big-num">4.9</b>
                <div className="pd-stars-gold">★★★★★</div>
                <small className="pd-verified-count">Based on 42 verified bookings</small>
                <hr />
                <div className="pd-sub-score-row">
                  <span>Product quality</span>
                  <b>4.9</b>
                </div>
                <div className="pd-sub-score-row">
                  <span>Cleanliness</span>
                  <b>5.0</b>
                </div>
                <div className="pd-sub-score-row">
                  <span>Service</span>
                  <b>4.8</b>
                </div>
              </div>

              <div className="pd-quotes-col">
                <div className="pd-quote-card">
                  <p>
                    “The chairs arrived spotless and looked beautiful for our ceremony. Quantities and delivery timing were easy to confirm.”
                  </p>
                  <small className="pd-quote-meta">Verified wedding booking · September 2026</small>
                </div>
                <div className="pd-quote-card">
                  <p>
                    “Comfortable, sturdy and exactly as shown. The team also helped us work out the right number for the room.”
                  </p>
                  <small className="pd-quote-meta">Verified corporate booking · August 2026</small>
                </div>

                <a href="/reviews" className="pd-btn-read-reviews">
                  Read all 42 reviews
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Complete your setup Cross-sell Cards matching 3rd image */}
        <section className="pd-section pd-bg-light">
          <div className="pd-section-inner">
            <div className="pd-section-kicker">FREQUENTLY HIRED TOGETHER</div>
            <h2 className="pd-section-heading">Complete your setup</h2>
            <p className="pd-section-sub">Add compatible items without leaving this product.</p>

            <div className="pd-swiping-carousel">
              {[
                { name: "White Chair Sash", price: "$2.50", category: "EVENT HIRE", image: featuredProduct.image },
                { name: "White Table Linen", price: "$18.00", category: "EVENT HIRE", image: "/images/tables-product.png" },
                { name: "Warm Festoon Lighting", price: "$95.00", category: "EVENT HIRE", image: "/images/lighting-product.png" },
                { name: "White Dinnerware Set", price: "$8.50", category: "EVENT HIRE", image: "/images/hero-event.png" },
              ].map((item, idx) => (
                <div key={idx} className="pd-product-card">
                  <div className="pd-card-img-wrap">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="pd-card-body">
                    <small className="pd-card-cat">{item.category}</small>
                    <h3 className="pd-card-title">{item.name}</h3>
                    <div className="pd-card-price">
                      From <b>{item.price}</b> <small>per event</small>
                    </div>
                    <a href="/basket" className="pd-btn-quick-add">
                      Quick add
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Choose the chair that fits your event matching 4th image */}
        <section className="pd-section" id="compare">
          <div className="pd-section-inner">
            <div className="pd-section-kicker">COMPARE SIMILAR SEATING</div>
            <h2 className="pd-section-heading">Choose the chair that fits your event</h2>
            <p className="pd-section-sub">
              Compare price, material, practical use and event style. Up to four items can be compared.
            </p>

            <div className="pd-compare-table-wrapper">
              <div className="pd-compare-matrix">
                {compareProducts.map((item) => (
                  <div key={item.slug} className="pd-compare-col">
                    <div className="pd-cmp-header">
                      <div className="pd-cmp-img-wrap">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <h3>{item.name}</h3>
                      <button
                        className={`pd-cmp-select-btn ${comparedItems.includes(item.slug) ? "selected" : ""}`}
                        onClick={() => toggleCompare(item.slug)}
                      >
                        {comparedItems.includes(item.slug) ? "Selected" : "+ Add to compare"}
                      </button>
                    </div>

                    <div className="pd-cmp-row">
                      <span className="pd-cmp-label">Price / event</span>
                      <b className="pd-cmp-val">{item.price}</b>
                    </div>
                    <div className="pd-cmp-row">
                      <span className="pd-cmp-label">Material</span>
                      <span className="pd-cmp-val">{item.material}</span>
                    </div>
                    <div className="pd-cmp-row">
                      <span className="pd-cmp-label">Weight</span>
                      <span className="pd-cmp-val">{item.weight}</span>
                    </div>
                    <div className="pd-cmp-row">
                      <span className="pd-cmp-label">Event style</span>
                      <span className="pd-cmp-val">{item.style}</span>
                    </div>
                    <div className="pd-cmp-row">
                      <span className="pd-cmp-label">Suitability</span>
                      <span className="pd-cmp-val">{item.suitability}</span>
                    </div>

                    <div className="pd-cmp-footer">
                      {item.slug === featuredProduct.slug ? (
                        <a href="/basket" className="pd-btn-primary">Add to quote</a>
                      ) : (
                        <a href={`/products/${item.slug}`} className="pd-btn-secondary">View details</a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 8: You may also like matching 4th image */}
        <section className="pd-section pd-bg-light">
          <div className="pd-section-inner">
            <div className="pd-section-kicker">RELATED & ALTERNATIVES</div>
            <h2 className="pd-section-heading">You may also like</h2>

            <div className="pd-swiping-carousel">
              {relatedProducts.map((item, idx) => (
                <div key={idx} className="pd-product-card">
                  <div className="pd-card-img-wrap">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="pd-card-body">
                    <small className="pd-card-cat">EVENT HIRE</small>
                    <h3 className="pd-card-title">{item.name}</h3>
                    <div className="pd-card-price">
                      From <b>{item.price}</b> <small>per event</small>
                    </div>
                    <a href="/products" className="pd-btn-secondary">
                      View details
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 9: Recently viewed matching 5th image */}
        <section className="pd-section">
          <div className="pd-section-inner">
            <div className="pd-section-kicker">YOUR BROWSING HISTORY</div>
            <h2 className="pd-section-heading">Recently viewed</h2>

            <div className="pd-recent-grid">
              {recentlyViewed.map((item, idx) => (
                <a key={idx} href="/products" className="pd-recent-card">
                  <img src={item.image} alt={item.name} />
                  <div className="pd-recent-info">
                    <b>{item.name}</b>
                    <small>From {item.price}</small>
                    <span className="pd-recent-link">View product →</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Section 10: Terracotta Ready Banner matching 5th image */}
        <section className="pd-ready-banner">
          <div className="pd-ready-inner">
            <div className="pd-ready-text">
              <div className="pd-ready-kicker">NEED HELP WITH QUANTITIES?</div>
              <h2>Let's plan the complete setup.</h2>
              <p>Tell us your guest count, venue and date. We'll help match chairs, tables and accessories.</p>
            </div>
            <div className="pd-ready-actions">
              <a href="/create-quote-01" className="pd-btn-ready-white">Get a tailored quote</a>
              <a href="/contact" className="pd-btn-ready-outline">Talk to our team</a>
            </div>
          </div>
        </section>
        {/* 
        ==========================================================================
        OLD CATALOGUE SECTIONS COMMENTED OUT
        ==========================================================================
        <section className="planning-search catalogue-planner">
          <div className="search-title">
            <div>
              <b>See what’s available for your event</b>
              <span>
                Set your dates, location and guest count to check relevant hire stock.
              </span>
            </div>
            <small>{availability}</small>
          </div>
          <div className="search-fields catalogue-availability-fields">
            <label>
              <span>EVENT TYPE</span>
              <select
                value={eventType === "All" ? eventTypes[0] : eventType}
                onChange={(e) => {
                  setEventType(e.target.value);
                  setPage(1);
                }}
              >
                {eventTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label>
              <span>EVENT DATE</span>
              <input
                id="event-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </label>
            <label>
              <span>RETURN DATE</span>
              <input
                id="return-date"
                type="date"
                min={eventDate}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </label>
            <label>
              <span>POSTCODE</span>
              <input
                id="event-postcode"
                inputMode="numeric"
                value={postcode}
                onChange={(e) =>
                  setPostcode(e.target.value.replace(/\D/g, "").slice(0, 4))
                }
              />
            </label>
            <label>
              <span>NUMBER OF GUESTS</span>
              <input
                type="number"
                min="1"
                value={guestCount}
                onChange={(e) =>
                  setGuestCount(Math.max(1, Number(e.target.value) || 1))
                }
              />
            </label>
            <button
              onClick={() =>
                setAvailability(
                  eventDate && returnDate && postcode.length === 4
                    ? `42 products checked for ${eventDate
                        .split("-")
                        .reverse()
                        .join("/")}–${returnDate
                        .split("-")
                        .reverse()
                        .join("/")} · ${guestCount} guests · ${postcode}`
                    : "Complete both dates and a four-digit postcode."
                )
              }
            >
              Check availability
            </button>
          </div>
        </section>
        <section className="category-rail">
          <div className="eyebrow">Browse your way</div>
          <div className="rail-head">
            <h2>Browse by subcategory</h2>
            <div className="rail-actions">
              <span>Click and drag to browse</span>
              <button
                aria-label="Previous categories"
                onClick={() =>
                  categoryRail.current?.scrollBy({ left: -460, behavior: "smooth" })
                }
              >
                ←
              </button>
              <button
                aria-label="Next categories"
                onClick={() =>
                  categoryRail.current?.scrollBy({ left: 460, behavior: "smooth" })
                }
              >
                →
              </button>
              <button onClick={() => setCategory("All")}>
                View all categories
              </button>
            </div>
          </div>
          <div
            ref={categoryRail}
            className="category-drag-rail"
            onPointerDown={(e) => {
              drag.current = {
                active: true,
                start: e.clientX,
                left: categoryRail.current?.scrollLeft || 0,
              };
              categoryRail.current?.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (drag.current.active && categoryRail.current)
                categoryRail.current.scrollLeft =
                  drag.current.left - (e.clientX - drag.current.start);
            }}
            onPointerUp={(e) => {
              drag.current.active = false;
              categoryRail.current?.releasePointerCapture(e.pointerId);
            }}
            onPointerCancel={() => {
              drag.current.active = false;
            }}
          >
            {categories.map((c) => (
              <button
                className={category === c[0] ? "active" : ""}
                onClick={() => setCategory(c[0])}
                key={c[0]}
              >
                <img src={c[2]} alt={c[0]} />
                <b>{c[0]}</b>
              </button>
            ))}
          </div>
        </section>
        <section className="catalogue-search">
          <label>
            ⌕
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={'Search “Tiffany chair”, “heater” or “6m marquee”'}
            />
            <button type="button">Search</button>
          </label>
          <span>
            Sort by{" "}
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="az">A to Z</option>
              <option value="za">Z to A</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="new">Newest first</option>
            </select>
          </span>
        </section>
        <section className="catalogue-workspace">
          <aside className="catalogue-filters">
            <div className="filter-card-head">
              <div>
                <div className="eyebrow">Refine products</div>
                <h3>Narrow your results</h3>
              </div>
              <button onClick={clearFilters}>Clear all</button>
            </div>
            <fieldset>
              <legend>Availability</legend>
              <label>
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(e) => setAvailableOnly(e.target.checked)}
                />
                Available for my dates<small>42</small>
              </label>
              <label>
                <input type="checkbox" />
                Show alternatives<small>8</small>
              </label>
            </fieldset>
            <fieldset>
              <legend>Category</legend>
              <label>
                <input
                  type="radio"
                  name="category"
                  checked={category === "All"}
                  onChange={() => setCategory("All")}
                />
                All products<small>42</small>
              </label>
              {["Chairs", "Tables", "Marquees", "Lighting", "Tableware"].map(
                (x, i) => (
                  <label key={x}>
                    <input
                      type="radio"
                      name="category"
                      checked={category === x}
                      onChange={() => setCategory(x)}
                    />
                    {x}
                    <small>{18 - i * 2}</small>
                  </label>
                )
              )}
            </fieldset>
            <fieldset>
              <legend>Event type</legend>
              <label>
                <input
                  type="radio"
                  name="event"
                  checked={eventType === "All"}
                  onChange={() => {
                    setEventType("All");
                    setPage(1);
                  }}
                />
                All event types
              </label>
              {eventTypes.map((x) => (
                <label key={x}>
                  <input
                    type="radio"
                    name="event"
                    checked={eventType === x}
                    onChange={() => {
                      setEventType(x);
                      setPage(1);
                    }}
                  />
                  {x}
                </label>
              ))}
            </fieldset>
            <fieldset className="price-range-filter">
              <legend>Price per item/event</legend>
              <div>
                <span>$0</span>
                <output>${maxPrice.toLocaleString()}</output>
              </div>
              <input
                aria-label="Maximum price"
                type="range"
                min="0"
                max="3000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
              <small>Showing items priced up to ${maxPrice.toLocaleString()}</small>
            </fieldset>
          </aside>
          <div className="catalogue-results">
            <div className="results-head">
              <div>
                <h2>{listing.length} products</h2>
                <small>{availability}</small>
              </div>
              <div>
                <button
                  className={view === "grid" ? "active" : ""}
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                >
                  ▦
                </button>
                <button
                  className={view === "list" ? "active" : ""}
                  onClick={() => setView("list")}
                  aria-label="List view"
                >
                  ☷
                </button>
              </div>
            </div>
            <div className="filter-chips">
              {availableOnly && (
                <span>
                  Available for my dates{" "}
                  <button onClick={() => setAvailableOnly(false)}>×</button>
                </span>
              )}
              {category !== "All" && (
                <span>
                  {category} <button onClick={() => setCategory("All")}>×</button>
                </span>
              )}
              {eventType !== "All" && (
                <span>
                  {eventType} <button onClick={() => setEventType("All")}>×</button>
                </span>
              )}
              <button onClick={clearFilters}>Clear all</button>
            </div>
            <div
              className={`reference-product-grid ${
                view === "list" ? "list-view" : ""
              }`}
            >
              <div className="product-two-row-swipe-wrapper">
                <div className="product-swipe-row">
                  {visibleProducts.slice(0, 4).map((p, i) => (
                    <article key={p.slug}>
                      <a className="product-image" href={`/product-${p.slug}`}>
                        <img src={p.image} alt={p.name} />
                        <em>{i % 4 === 0 ? "POPULAR" : i % 5 === 0 ? "PREMIUM" : ""}</em>
                        <i>♡</i>
                      </a>
                      <div>
                        <small>{p.category}</small>
                        <h3>
                          <a href={`/product-${p.slug}`}>{p.name}</a>
                        </h3>
                        <span className="stars">
                          ★ 4.{9 - (i % 3)} <small>({12 + i})</small>
                        </span>
                        <p>● &nbsp;Available · Professional unit prepared</p>
                        <div className="colour-dot">
                          ● &nbsp;{(i % 3) + 1} colour{(i % 3) ? "s" : ""}
                        </div>
                        <b className="catalogue-price">
                          from <strong>{p.price.replace("each", "")}</strong>{" "}
                          <small>
                            per item / day
                            <br />
                            GST calculated at checkout
                          </small>
                        </b>
                        <footer>
                          <a href={`/product-${p.slug}`}>View details</a>
                          <a href="/basket">Quick add</a>
                        </footer>
                      </div>
                    </article>
                  ))}
                </div>
                {visibleProducts.length > 4 && (
                  <div className="product-swipe-row">
                    {visibleProducts.slice(4, 8).map((p, i) => {
                      const idx = i + 4;
                      return (
                        <article key={p.slug}>
                          <a className="product-image" href={`/product-${p.slug}`}>
                            <img src={p.image} alt={p.name} />
                            <em>{idx % 4 === 0 ? "POPULAR" : idx % 5 === 0 ? "PREMIUM" : ""}</em>
                            <i>♡</i>
                          </a>
                          <div>
                            <small>{p.category}</small>
                            <h3>
                              <a href={`/product-${p.slug}`}>{p.name}</a>
                            </h3>
                            <span className="stars">
                              ★ 4.{9 - (idx % 3)} <small>({12 + idx})</small>
                            </span>
                            <p>● &nbsp;Available · Professional unit prepared</p>
                            <div className="colour-dot">
                              ● &nbsp;{(idx % 3) + 1} colour{(idx % 3) ? "s" : ""}
                            </div>
                            <b className="catalogue-price">
                              from <strong>{p.price.replace("each", "")}</strong>{" "}
                              <small>
                                per item / day
                                <br />
                                GST calculated at checkout
                              </small>
                            </b>
                            <footer>
                              <a href={`/product-${p.slug}`}>View details</a>
                              <a href="/basket">Quick add</a>
                            </footer>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            {listing.length === 0 && (
              <div className="empty-results">
                <h3>No matching products</h3>
                <p>
                  Try another search or clear the filters to see the complete hire
                  range.
                </p>
                <button onClick={clearFilters}>Clear filters</button>
              </div>
            )}
            {listing.length > 0 && (
              <nav className="catalogue-pages" aria-label="Product pages">
                <button disabled={page === 1} onClick={() => goToPage(page - 1)}>
                  ← Previous
                </button>
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <button
                    className={page === n ? "active" : ""}
                    aria-current={page === n ? "page" : undefined}
                    onClick={() => goToPage(n)}
                    key={n}
                  >
                    {n}
                  </button>
                ))}
                <button
                  disabled={page === pageCount}
                  onClick={() => goToPage(page + 1)}
                >
                  Next →
                </button>
              </nav>
            )}
            <section className="catalogue-advice">
              <img
                src="/images/lighting-product.png"
                alt="Outdoor event planning"
              />
              <div>
                <div className="eyebrow">{productsData.advice.kicker}</div>
                <h2>{productsData.advice.title}</h2>
                <p>{productsData.advice.text}</p>
                {productsData.advice.articles.map((item) => (
                  <b key={item}>{item}</b>
                ))}
              </div>
            </section>
          </div>
        </section>
        <section className="catalogue-cta">
          <div>
            <small>{productsData.cta.kicker}</small>
            <h2>{productsData.cta.title}</h2>
            <p>{productsData.cta.text}</p>
          </div>
          <div>
            <a href="/request-quote">{productsData.cta.ctaPrimary}</a>
            <a href="/contact">{productsData.cta.ctaSecondary}</a>
          </div>
        </section>
        */}

      </main>
      <PublicFooter />
    </div>
  );
}
