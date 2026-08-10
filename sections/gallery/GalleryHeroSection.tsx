"use client";

import React from "react";
import galleryData from "@/data/pages/gallery.json";

interface GalleryHeroSectionProps {
  onSelectCollection?: (collectionTag: string) => void;
}

export function GalleryHeroSection({ onSelectCollection }: GalleryHeroSectionProps) {
  const hero = galleryData.hero;
  const collections = galleryData.collections;

  const handleCollectionClick = (tag: string) => {
    if (onSelectCollection) {
      onSelectCollection(tag);
    }
    const el = document.getElementById("gallery-browser");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full">
      {/* Main Hero Header */}
      <section className="relative w-full min-h-[520px] lg:min-h-[580px] bg-slate-900 text-white flex flex-col justify-between overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-event.png"
            alt="Real events practical inspiration hero"
            className="w-full h-full object-cover opacity-40 brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08182b]/90 via-[#0a1e36]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08182b] via-transparent to-black/40" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 w-full flex flex-col justify-between flex-1">
          {/* Breadcrumb Navigation */}
          <nav className="text-xs sm:text-sm text-slate-300 mb-8 flex items-center gap-2 font-medium">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <span className="text-slate-500">/</span>
            <span className="text-slate-100 font-semibold">Gallery</span>
          </nav>

          {/* Hero Main Copy & Actions */}
          <div className="max-w-2xl my-auto py-6">
            <span className="inline-block text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase mb-3">
              {hero.kicker}
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-4 whitespace-pre-line tracking-tight">
              {hero.title}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-normal">
              {hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#gallery-browser"
                style={{ color: "#ffffff" }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#e05638] hover:bg-[#cb472b] font-bold text-sm sm:text-base shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                Explore the gallery
              </a>
              <a
                href="#gallery-browser"
                onClick={(e) => {
                  e.preventDefault();
                  handleCollectionClick("Real Event");
                }}
                style={{ color: "#0f172a" }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 font-bold text-sm sm:text-base shadow transition-all transform hover:-translate-y-0.5"
              >
                View case studies
              </a>
            </div>
          </div>

          {/* Bottom Glass Badge (Permission-led gallery) */}
          <div className="pt-6">
            <div className="inline-flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 bg-[#0a1e36]/85 backdrop-blur-md border border-white/20 px-4 py-3 rounded-xl max-w-md shadow-xl">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold text-white text-xs sm:text-sm">
                  {hero.badgeTitle}
                </span>
              </div>
              <span className="hidden sm:inline text-white/30">|</span>
              <p className="text-slate-300 text-xs leading-snug">
                {hero.badgeText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore By Collection Section */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-[#e05638] font-bold text-xs tracking-widest uppercase block mb-1">
              BROWSE YOUR WAY
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              Explore by collection
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Start with complete events, individual equipment or the setup journey.
            </p>
          </div>

          {/* Collection Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((item) => (
              <div
                key={item.id}
                onClick={() => handleCollectionClick(item.tag)}
                className="group bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono font-bold text-xs text-[#e05638] block mb-1">
                      {item.id}
                    </span>
                    <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-[#e05638] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#e05638] group-hover:translate-x-1 transition-transform">
                    Explore collection
                    <span className="text-base leading-none">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
