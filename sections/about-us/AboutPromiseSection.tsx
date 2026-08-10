"use client";

import React from "react";
import aboutData from "@/data/pages/about.json";

export function AboutPromiseSection() {
  const promise = aboutData.promise;

  return (
    <section className="bg-[#f6f3eb]/60 py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-1">
            {promise.kicker}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#082b50] leading-tight font-serif mb-2">
            {promise.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {promise.subtitle}
          </p>
        </div>

        {/* 5 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {promise.items.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl mb-4 block">{item.icon}</span>
                <h3 className="font-extrabold text-[#082b50] text-base mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
