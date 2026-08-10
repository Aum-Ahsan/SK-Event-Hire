"use client";

import React from "react";
import aboutData from "@/data/pages/about.json";

export function AboutValuesSection() {
  const values = aboutData.values;

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-1">
            {values.kicker}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#082b50] leading-tight font-serif mb-2">
            {values.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {values.subtitle}
          </p>
        </div>

        {/* 5 Value Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {values.items.map((item) => (
            <div
              key={item.id}
              className="bg-[#fdfbf7] border border-amber-200/60 rounded-2xl p-5 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-mono font-bold text-xs text-amber-600/70">
                    {item.id}
                  </span>
                </div>
                <h3 className="font-extrabold text-[#082b50] text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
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
