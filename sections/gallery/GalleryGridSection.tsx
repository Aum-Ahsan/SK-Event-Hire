"use client";

import React, { useState, useMemo, useEffect } from "react";
import galleryData from "@/data/pages/gallery.json";

export interface GalleryItem {
  slug: string;
  title: string;
  tag: string;
  eventType: string;
  category: string;
  style: string;
  guestRange: string;
  meta: string;
  details: string;
  image: string;
  images?: string[];
  tags: string[];
  setting?: string;
  description?: string;
  products?: string[];
}

interface GalleryGridSectionProps {
  selectedCollectionTag?: string;
}

export function GalleryGridSection({ selectedCollectionTag }: GalleryGridSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [eventType, setEventType] = useState("All event types");
  const [productCategory, setProductCategory] = useState("All products");
  const [styleFilter, setStyleFilter] = useState("All styles");
  const [activeQuickTag, setActiveQuickTag] = useState("All inspiration");
  
  const [visibleCount, setVisibleCount] = useState(6);
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Touch Swipe State for swapping images
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Card Image Swapping state (slug -> image index)
  const [cardImageIndices, setCardImageIndices] = useState<Record<string, number>>({});

  // Sync prop from collection click
  useEffect(() => {
    if (selectedCollectionTag) {
      if (selectedCollectionTag === "Real Event" || selectedCollectionTag === "Equipment" || selectedCollectionTag === "Customer Photo") {
        setSearchQuery("");
      }
    }
  }, [selectedCollectionTag]);

  // Keyboard navigation for image swapping in lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeLightboxItem) return;
      const images = activeLightboxItem.images && activeLightboxItem.images.length > 0
        ? activeLightboxItem.images
        : [activeLightboxItem.image];
      if (images.length <= 1) return;

      if (e.key === "ArrowLeft") {
        setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      } else if (e.key === "ArrowRight") {
        setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      } else if (e.key === "Escape") {
        setActiveLightboxItem(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLightboxItem]);

  const rawCards = galleryData.showcaseCards as GalleryItem[];
  const filters = galleryData.filters;

  // Filter items based on current search & select inputs & quick tags
  const filteredCards = useMemo(() => {
    return rawCards.filter((card) => {
      if (selectedCollectionTag && selectedCollectionTag !== "All") {
        if (card.tag !== selectedCollectionTag && !card.tags.includes(selectedCollectionTag)) {
          return false;
        }
      }

      if (activeQuickTag !== "All inspiration") {
        if (activeQuickTag === "20-50 guests") {
          if (!card.meta.includes("20-50") && !card.guestRange?.includes("20-50")) return false;
        } else {
          if (!card.tags.includes(activeQuickTag) && card.eventType !== activeQuickTag && card.style !== activeQuickTag) {
            return false;
          }
        }
      }

      if (eventType !== "All event types") {
        if (card.eventType !== eventType && !card.tags.includes(eventType)) return false;
      }

      if (productCategory !== "All products") {
        if (card.category !== productCategory && !card.details.toLowerCase().includes(productCategory.toLowerCase())) return false;
      }

      if (styleFilter !== "All styles") {
        if (card.style !== styleFilter && !card.tags.includes(styleFilter)) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = card.title.toLowerCase().includes(q);
        const matchDetails = card.details.toLowerCase().includes(q);
        const matchTag = card.tag.toLowerCase().includes(q);
        const matchProducts = card.products?.some((p) => p.toLowerCase().includes(q));
        if (!matchTitle && !matchDetails && !matchTag && !matchProducts) return false;
      }

      return true;
    });
  }, [rawCards, selectedCollectionTag, activeQuickTag, eventType, productCategory, styleFilter, searchQuery]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setEventType("All event types");
    setProductCategory("All products");
    setStyleFilter("All styles");
    setActiveQuickTag("All inspiration");
  };

  const openLightbox = (item: GalleryItem) => {
    setActiveLightboxItem(item);
    setActiveImageIndex(0);
  };

  const swapCardImage = (slug: string, max: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardImageIndices((prev) => ({
      ...prev,
      [slug]: ((prev[slug] || 0) + 1) % max,
    }));
  };

  const currentImages = activeLightboxItem
    ? activeLightboxItem.images && activeLightboxItem.images.length > 0
      ? activeLightboxItem.images
      : [activeLightboxItem.image]
    : [];

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || currentImages.length <= 1) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 40) {
      // Swipe Left -> Next image
      setActiveImageIndex((prev) => (prev === currentImages.length - 1 ? 0 : prev + 1));
    } else if (diff < -40) {
      // Swipe Right -> Prev image
      setActiveImageIndex((prev) => (prev === 0 ? currentImages.length - 1 : prev - 1));
    }
    setTouchStartX(null);
  };

  return (
    <section id="gallery-browser" className="bg-slate-50/50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[#e05638] font-bold text-xs tracking-widest uppercase block mb-1">
              EVENT INSPIRATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Find ideas for your event
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Filter by occasion, equipment, atmosphere and guest range.
            </p>
          </div>

          {/* Right Green Pill */}
          <div className="inline-flex items-center gap-2 bg-[#e7f5ef] border border-[#a8e2cc] px-3.5 py-1.5 rounded-full text-[#15765f] text-xs font-semibold self-start md:self-auto">
            <span className="w-2 h-2 rounded-full bg-[#15765f]" />
            All permission-cleared images
          </div>
        </div>

        {/* Filter Bar Box */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Search Input */}
            <div className="relative lg:col-span-1">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-sm">
                🔍
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chairs, marquees, garden..."
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#e05638] focus:bg-white"
              />
            </div>

            {/* Event Type Select */}
            <div>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#e05638] focus:bg-white cursor-pointer font-medium"
              >
                {filters.eventTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Product Category Select */}
            <div>
              <select
                value={productCategory}
                onChange={(e) => setProductCategory(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#e05638] focus:bg-white cursor-pointer font-medium"
              >
                {filters.productCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Style Select */}
            <div>
              <select
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#e05638] focus:bg-white cursor-pointer font-medium"
              >
                {filters.styles.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Apply Filters Button */}
            <div>
              <button
                type="button"
                style={{ color: "#ffffff" }}
                onClick={() => setVisibleCount(6)}
                className="w-full py-2.5 px-4 bg-[#e05638] hover:bg-[#cb472b] font-bold text-sm rounded-xl shadow transition-colors"
              >
                Apply filters
              </button>
            </div>
          </div>
        </div>

        {/* Quick Filter Pills Row */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {filters.quickTags.map((tag) => {
            const isActive = activeQuickTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveQuickTag(tag)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? "bg-[#0d2847] text-white shadow"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {tag}
              </button>
            );
          })}
          {(activeQuickTag !== "All inspiration" ||
            eventType !== "All event types" ||
            productCategory !== "All products" ||
            styleFilter !== "All styles" ||
            searchQuery.trim() !== "") && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="px-3 py-1.5 text-xs font-bold text-[#e05638] hover:underline ml-2"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Gallery Grid */}
        {filteredCards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredCards.slice(0, visibleCount).map((card) => {
              const cardImages = card.images && card.images.length > 0 ? card.images : [card.image];
              const cardActiveIndex = cardImageIndices[card.slug] || 0;
              const displayImg = cardImages[cardActiveIndex] || card.image;

              return (
                <article
                  key={card.slug}
                  className="group bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {/* Image Stack */}
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={displayImg}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

                    {/* Top-Right Expand & Swap Buttons */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                      {cardImages.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => swapCardImage(card.slug, cardImages.length, e)}
                          className="px-2.5 py-1 rounded-full bg-black/60 hover:bg-black text-white text-[11px] font-bold backdrop-blur transition-all shadow"
                          title="Swap preview image"
                        >
                          ⇄ {cardActiveIndex + 1}/{cardImages.length}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openLightbox(card)}
                        className="w-9 h-9 rounded-full bg-white/95 text-slate-800 hover:bg-white flex items-center justify-center shadow-md hover:scale-110 transition-all"
                        title="View details"
                        aria-label={`View image details for ${card.title}`}
                      >
                        🔍
                      </button>
                    </div>

                    {/* Bottom-Left Pill Tag */}
                    <div className="absolute bottom-3 left-3 z-10">
                      <span className="bg-[#08182b]/85 backdrop-blur text-white text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                        {card.tag}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-lg mb-1 group-hover:text-[#e05638] transition-colors leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-[#e05638] font-bold text-xs mb-2">
                        {card.meta}
                      </p>
                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                        {card.details}
                      </p>
                    </div>

                    {/* Action link */}
                    <button
                      type="button"
                      onClick={() => openLightbox(card)}
                      className="inline-flex items-center gap-1 text-[#e05638] font-bold text-xs sm:text-sm hover:underline self-start"
                    >
                      View image details <span className="text-base leading-none">→</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 mb-8">
            <p className="text-slate-500 text-base mb-4">
              No gallery images match your currently selected filters.
            </p>
            <button
              type="button"
              style={{ color: "#ffffff" }}
              onClick={handleClearFilters}
              className="px-5 py-2.5 rounded-xl bg-[#e05638] font-bold text-sm shadow hover:bg-[#cb472b] transition-colors"
            >
              Clear gallery filters
            </button>
          </div>
        )}

        {/* Load More Button */}
        {visibleCount < filteredCards.length && (
          <div className="text-center mb-12">
            <button
              type="button"
              style={{ color: "#0f172a" }}
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className="px-8 py-3.5 bg-white border border-slate-300 hover:border-slate-400 font-bold text-sm rounded-xl shadow-sm hover:bg-slate-50 transition-all"
            >
              Load more inspiration
            </button>
          </div>
        )}

        {/* Bottom Filter Alert Bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm shadow-sm">
          <div className="flex items-center gap-3 text-slate-600">
            <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-mono font-bold text-xs shrink-0">
              ℹ
            </span>
            <p>
              No gallery images match every selected filter? Try broadening your search or clear options to see all Melbourne event inspiration.
            </p>
          </div>
          <button
            type="button"
            style={{ color: "#0f172a" }}
            onClick={handleClearFilters}
            className="px-4 py-2 border border-slate-300 hover:bg-slate-50 font-bold text-xs rounded-lg whitespace-nowrap transition-colors shrink-0"
          >
            Clear gallery filters
          </button>
        </div>
      </div>

      {/* ACCESSIBLE IMAGE VIEWER LIGHTBOX MODAL WITH SWAPPING & TOUCH GESTURES */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
          onClick={() => setActiveLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-5xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 my-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="bg-[#08182b] px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[#e05638] text-[11px] font-bold tracking-widest uppercase block">
                  ACCESSIBLE IMAGE VIEWER
                </span>
                <h2 className="text-white text-base sm:text-lg font-bold">
                  See each setup in detail (Use ← → keys or swipe to swap photos)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightboxItem(null)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center font-bold text-lg transition-colors"
                aria-label="Close viewer"
              >
                ✕
              </button>
            </div>

            {/* Modal Content Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
              {/* Left Side: Photo Slider & Touch Swipe Controls */}
              <div
                className="lg:col-span-7 bg-black flex flex-col justify-between relative group p-4 sm:p-6 select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <div className="relative w-full h-[320px] sm:h-[400px] flex items-center justify-center overflow-hidden rounded-xl bg-slate-950">
                  <img
                    key={activeImageIndex}
                    src={currentImages[activeImageIndex] || activeLightboxItem.image}
                    alt={activeLightboxItem.title}
                    className="max-h-full max-w-full object-contain transition-all duration-300"
                  />

                  {/* Swipe / Arrow Hint Overlay */}
                  {currentImages.length > 1 && (
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur text-white text-[11px] font-bold px-2.5 py-1 rounded-md opacity-75">
                      ⇄ Swipe or click arrows to swap
                    </div>
                  )}

                  {/* Previous / Next Arrow Controls */}
                  {currentImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex((prev) =>
                            prev === 0 ? currentImages.length - 1 : prev - 1
                          )
                        }
                        className="absolute left-3 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center font-bold text-xl transition-all shadow"
                        aria-label="Previous photo"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex((prev) =>
                            prev === currentImages.length - 1 ? 0 : prev + 1
                          )
                        }
                        className="absolute right-3 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center font-bold text-xl transition-all shadow"
                        aria-label="Next photo"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {/* Bottom Swapping Thumbnails & Counter */}
                {currentImages.length > 1 && (
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex gap-2">
                      {currentImages.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          className={`w-12 h-10 rounded-md overflow-hidden border-2 transition-all ${
                            activeImageIndex === idx ? "border-[#e05638] scale-105" : "border-transparent opacity-60 hover:opacity-100"
                          }`}
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-slate-300">
                      {activeImageIndex + 1} / {currentImages.length}
                    </span>
                  </div>
                )}
              </div>

              {/* Right Side: Dark Navy Spec Panel */}
              <div className="lg:col-span-5 bg-[#0a1e36] text-white p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800">
                <div>
                  <span className="inline-block bg-[#e05638]/20 text-[#e05638] text-[11px] font-bold px-2.5 py-1 rounded uppercase tracking-wider mb-3">
                    {activeLightboxItem.tag} • CASE STUDY
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2 leading-tight">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                    {activeLightboxItem.description ||
                      "A complete event setup featuring coordinated hire furniture, specialized weather marquee protection, and layered lighting."}
                  </p>

                  {/* Spec Sheet Table */}
                  <div className="space-y-2.5 mb-6 text-xs sm:text-sm bg-[#081628] p-4 rounded-xl border border-slate-800">
                    <div className="flex justify-between border-b border-slate-800/80 pb-2">
                      <span className="text-slate-400">Guest range</span>
                      <span className="font-semibold text-slate-200">
                        {activeLightboxItem.guestRange || "80-100 guests"}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-slate-800/80 pb-2">
                      <span className="text-slate-400">Setting</span>
                      <span className="font-semibold text-slate-200">
                        {activeLightboxItem.setting || "Outdoor · Clearspan marquee"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Style</span>
                      <span className="font-semibold text-slate-200">
                        {activeLightboxItem.style || "Warm lighting"}
                      </span>
                    </div>
                  </div>

                  {/* Products Shown List */}
                  {activeLightboxItem.products && (
                    <div className="mb-6">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Products shown
                      </h4>
                      <div className="space-y-1.5">
                        {activeLightboxItem.products.map((prod) => (
                          <a
                            key={prod}
                            href="/products"
                            className="flex items-center justify-between text-xs sm:text-sm text-slate-200 hover:text-[#e05638] bg-slate-900/60 px-3 py-2 rounded-lg border border-slate-800 transition-colors"
                          >
                            <span>{prod}</span>
                            <span className="text-[#e05638] font-bold">→</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Action Button */}
                <div className="pt-4 border-t border-slate-800">
                  <a
                    href={`/gallery-event-${activeLightboxItem.slug}`}
                    style={{ color: "#ffffff" }}
                    className="w-full py-3 px-4 rounded-xl bg-[#e05638] hover:bg-[#cb472b] font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
                  >
                    View this event
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
