"use client";

import React, { useState } from "react";
import aboutData from "@/data/pages/about.json";

const heroImages = [
  "/images/warehouse-team.png",
  "/images/hero-event.png",
  "/images/event-planning-hero.png",
];

export function AboutHeroSection() {
  const hero = aboutData.hero;
  const [heroImgIndex, setHeroImgIndex] = useState(0);

  const swapHeroImage = () => {
    setHeroImgIndex((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <section className="bg-[#f6f3eb] py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column Text & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-2">
                {hero.kicker}
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#082b50] leading-[1.1] tracking-tight font-serif">
                {hero.title}
              </h1>
            </div>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              {hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/products"
                style={{ color: "#ffffff" }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#e05638] hover:bg-[#cb472b] font-bold text-sm sm:text-base shadow-md transition-all transform hover:-translate-y-0.5"
              >
                Explore hire products <span className="ml-1 text-base">→</span>
              </a>
              <a
                href="/request-quote"
                style={{ color: "#082b50" }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 font-bold text-sm sm:text-base shadow-sm transition-all transform hover:-translate-y-0.5"
              >
                Request a quote
              </a>
            </div>

            {/* Checkmark note */}
            <div className="flex items-center gap-2 pt-2 text-[#15765f] text-xs sm:text-sm font-semibold">
              <span className="w-5 h-5 rounded-full bg-[#e7f5ef] border border-[#a8e2cc] flex items-center justify-center text-xs">
                ✓
              </span>
              <span>{hero.checkText}</span>
            </div>
          </div>

          {/* Right Column Photo & Glass Badge with Image Swapping */}
          <div className="lg:col-span-6 relative">
            <div
              onClick={swapHeroImage}
              className="group relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 aspect-[4/3] bg-slate-200 cursor-pointer"
              title="Click to swap image"
            >
              <img
                key={heroImgIndex}
                src={heroImages[heroImgIndex]}
                alt="SK Event Hire team preparing equipment"
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />

              {/* Swapping indicator button */}
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-full opacity-90 group-hover:opacity-100 flex items-center gap-1.5 shadow">
                <span>⇄</span> Swap photo ({heroImgIndex + 1}/{heroImages.length})
              </div>
            </div>

            {/* Overlaid Badge Box (Bottom Left of Image) */}
            <div
              onClick={swapHeroImage}
              className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 max-w-xs bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-slate-200/80 cursor-pointer hover:border-[#e05638] transition-colors"
            >
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm leading-snug">
                {hero.badgeTitle}
              </h4>
              <p className="text-slate-500 text-[11px] sm:text-xs mt-1">
                {hero.badgeSubtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
