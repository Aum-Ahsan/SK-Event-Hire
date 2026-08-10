"use client";

import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export function GalleryStoryPage() {
  return (
    <div className="public-site editorial-page min-h-screen flex flex-col bg-slate-50">
      <PublicHeader active="Gallery" />

      <main className="flex-1">
        {/* Dark Hero Banner */}
        <section className="relative bg-[#08182b] text-white py-16 sm:py-20 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-30">
            <img
              src="/images/hero-event.png"
              alt="Weather-ready garden reception"
              className="w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08182b] via-[#08182b]/80 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <a
              href="/gallery"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white font-bold text-xs sm:text-sm mb-6 transition-colors"
            >
              ← Back to gallery
            </a>
            <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-2">
              REAL EVENT CASE STUDY
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-4 max-w-3xl">
              Weather-ready garden reception
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Outdoor venue | Melbourne | Area disclosed with permission | approximately 80 guests | equipment hire and setup coordination
            </p>
          </div>
        </section>

        {/* THE BRIEF SECTION */}
        <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <span className="text-[#e05638] font-bold text-xs tracking-widest uppercase block mb-1">
                  THE BRIEF
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 leading-tight">
                  A warm outdoor celebration with a practical weather plan
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                  The couple wanted an intimate garden dining experience for their guests while retaining a complete wet-weather fallback. The venue offered a short setup window, lawn surfaces and limited covered space.
                </p>

                {/* 4 Stat Boxes */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="block font-black text-2xl sm:text-3xl text-slate-900">
                      80
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">
                      expected guests
                    </span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="block font-black text-2xl sm:text-3xl text-slate-900">
                      3 hrs
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">
                      setup window
                    </span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="block font-black text-2xl sm:text-3xl text-slate-900">
                      2
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">
                      outdoor zones
                    </span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="block font-black text-2xl sm:text-3xl text-slate-900">
                      1
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">
                      backup marquee
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-[4/3]">
                  <img
                    src="/images/warehouse-team.png"
                    alt="Planning team reviewing setup"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT WAS SUPPLIED SECTION */}
        <section className="py-12 sm:py-16 bg-amber-50/30 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="text-[#e05638] font-bold text-xs tracking-widest uppercase block mb-1">
                WHAT WAS SUPPLIED
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                Products and services working as one plan
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm max-w-3xl">
                Quantities and categories are shown as a design example and must be confirmed against the approved event record before publication.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Product Table List */}
              <div className="lg:col-span-6 bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-3">
                {[
                  {
                    name: "80 x White Tiffany Chair",
                    category: "Seating",
                    image: "/images/chairs-product.png",
                  },
                  {
                    name: "8 x Rustic Banquet Table",
                    category: "Tables",
                    image: "/images/tables-product.png",
                  },
                  {
                    name: "1 x Event Marquee",
                    category: "Weather cover",
                    image: "/images/marquee-product.png",
                  },
                  {
                    name: "2 x Warm Festoon Sets",
                    category: "Lighting",
                    image: "/images/lighting-product.png",
                  },
                  {
                    name: "Delivery, placement and setup",
                    category: "Technical logistics",
                    image: "/images/hero-event.png",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-white overflow-hidden border border-slate-200 shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-slate-400 block">
                          {item.category}
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm">
                          {item.name}
                        </h4>
                      </div>
                    </div>
                    <a
                      href="/products"
                      className="text-xs font-bold text-[#e05638] hover:underline whitespace-nowrap"
                    >
                      View →
                    </a>
                  </div>
                ))}
              </div>

              {/* Right Collage */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[16/9]">
                  <img
                    src="/images/hero-event.png"
                    alt="Main dining setup"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200 aspect-[4/3]">
                    <img
                      src="/images/chairs-product.png"
                      alt="Chairs layout"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200 aspect-[4/3]">
                    <img
                      src="/images/decor-product.png"
                      alt="Garden details"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT CAME TOGETHER SECTION */}
        <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Collage */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[16/9]">
                  <img
                    src="/images/tables-product.png"
                    alt="Tables setup"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200 aspect-[4/3]">
                    <img
                      src="/images/lighting-product.png"
                      alt="Lighting details"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200 aspect-[4/3]">
                    <img
                      src="/images/hero-marquee-event.png"
                      alt="Marquee setup"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6">
                <span className="text-[#e05638] font-bold text-xs tracking-widest uppercase block mb-1">
                  HOW IT CAME TOGETHER
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 leading-tight">
                  A clear layout, covered dining and an organised setup sequence
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  The coordinated delivery sequence inside the venue window maintained clear movement paths and placed the covered dining area before furniture and lighting details were completed.
                </p>

                {/* Outcome Highlight Box */}
                <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-5 mb-6">
                  <h4 className="font-bold text-amber-900 text-sm mb-1">
                    Published outcome
                  </h4>
                  <p className="text-amber-800 text-xs sm:text-sm leading-relaxed">
                    Only venue-approved location details and verified customer feedback are published. No quote or customer data is disclosed without written permission.
                  </p>
                </div>

                <a
                  href="/gallery"
                  style={{ color: "#ffffff" }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 font-bold text-sm shadow transition-colors"
                >
                  View all event photos →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA SECTION ("CREATE A SIMILAR SETUP") */}
        <section className="py-12 sm:py-16 bg-[#08182b] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-slate-800 bg-[#0a1e36] shadow-2xl">
              {/* Left Image */}
              <div className="lg:col-span-6 relative aspect-[16/9] lg:aspect-auto">
                <img
                  src="/images/hero-event.png"
                  alt="Use event starting point"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 lg:hidden" />
              </div>

              {/* Right Box */}
              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
                <span className="text-[#e05638] font-bold text-xs tracking-widest uppercase block mb-2">
                  CREATE A SIMILAR SETUP
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
                  Use this event as a practical starting point.
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                  Add the shown products to a quote or ask our planning team to adapt the layout for your venue, guest count and date.
                </p>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="/request-quote"
                    style={{ color: "#ffffff" }}
                    className="px-6 py-3.5 rounded-xl bg-[#e05638] hover:bg-[#cb472b] font-bold text-sm shadow-lg transition-colors"
                  >
                    Add shown products to quote
                  </a>
                  <a
                    href="/contact"
                    style={{ color: "#0f172a" }}
                    className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 font-bold text-sm shadow transition-colors"
                  >
                    Ask our planning team
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
