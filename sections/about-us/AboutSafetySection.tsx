"use client";

import React from "react";
import aboutData from "@/data/pages/about.json";

export function AboutSafetySection() {
  const safety = aboutData.safety;

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column Content & 2x2 Feature Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-1">
                {safety.kicker}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#082b50] leading-tight font-serif mb-3">
                {safety.title}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {safety.desc}
              </p>
            </div>

            {/* 2x2 Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {safety.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-lg mb-2 block">{feat.icon}</span>
                    <h3 className="font-extrabold text-[#082b50] text-sm mb-1">
                      {feat.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Red/Pink Disclaimer Notice Bar */}
            <div className="bg-[#fef2f2] border border-[#fca5a5] rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm">
              <span className="w-5 h-5 rounded-full bg-[#fee2e2] text-[#b91c1c] font-bold flex items-center justify-center shrink-0 mt-0.5">
                ⓘ
              </span>
              <p className="text-[#991b1b] text-xs leading-relaxed">
                {safety.disclaimer}
              </p>
            </div>
          </div>

          {/* Right Column Image */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 aspect-[4/3] bg-slate-100">
              <img
                src={safety.image}
                alt="Outdoor marquee safety setup"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
