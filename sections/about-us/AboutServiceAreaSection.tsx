"use client";

import React from "react";
import aboutData from "@/data/pages/about.json";

export function AboutServiceAreaSection() {
  const sa = aboutData.serviceArea;

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column SVG Suburb Radius Diagram */}
          <div className="lg:col-span-6 bg-[#f6f3eb] rounded-3xl p-6 sm:p-8 border border-slate-200 flex items-center justify-center relative aspect-square max-w-lg mx-auto w-full">
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {/* Outer dashed rings */}
              <circle cx="200" cy="200" r="160" strokeDasharray="4 4" stroke="#d8e0e7" />
              <circle cx="200" cy="200" r="110" strokeDasharray="4 4" stroke="#d8e0e7" />
              <circle cx="200" cy="200" r="60" strokeDasharray="4 4" stroke="#d8e0e7" />

              {/* Diagonal Spokes */}
              <line x1="80" y1="80" x2="320" y2="320" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="80" y1="320" x2="320" y2="80" stroke="#e2e8f0" strokeWidth="1" />
            </svg>

            {/* Central Node Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#08182b] text-white w-14 h-14 rounded-full flex flex-col items-center justify-center shadow-lg border-2 border-white">
              <span className="text-[10px] font-mono text-slate-300">📍</span>
              <span className="font-extrabold text-xs">SK</span>
            </div>

            {/* Suburb Label Pills */}
            <div className="absolute top-[12%] left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 shadow-sm border border-slate-200">
              Northern suburbs
            </div>
            <div className="absolute bottom-[12%] left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 shadow-sm border border-slate-200">
              Southern suburbs
            </div>
            <div className="absolute top-1/2 right-[6%] -translate-y-1/2 bg-white/95 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 shadow-sm border border-slate-200">
              Eastern suburbs
            </div>
            <div className="absolute top-1/2 left-[6%] -translate-y-1/2 bg-white/95 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 shadow-sm border border-slate-200">
              Western suburbs
            </div>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-1">
                {sa.kicker}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#082b50] leading-tight font-serif mb-3">
                {sa.title}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {sa.desc}
              </p>
            </div>

            {/* List */}
            <div className="space-y-3 pt-2">
              {sa.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80"
                >
                  <span className="text-base shrink-0 mt-0.5">
                    {idx === 0 ? "✓" : idx === 1 ? "🗓" : "🚚"}
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#082b50] text-xs sm:text-sm">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-xs mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action */}
            <div className="pt-2">
              <a
                href="/contact"
                style={{ color: "#ffffff" }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#e05638] hover:bg-[#cb472b] font-bold text-sm shadow-md transition-all transform hover:-translate-y-0.5"
              >
                Check your suburb <span className="text-base">→</span>
              </a>
              <p className="text-[11px] text-slate-400 mt-2 italic">
                {sa.subtext}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
