"use client";

import React, { useState } from "react";
import aboutData from "@/data/pages/about.json";

const stepImages: Record<number, string> = {
  1: "/images/chairs-product.png",
  2: "/images/tableware-product.png",
  3: "/images/warehouse-team.png",
  4: "/images/flooring-product.png",
  5: "/images/hero-marquee-event.png",
  6: "/images/decor-product.png",
  7: "/images/tables-product.png",
};

export function AboutQualitySection() {
  const quality = aboutData.quality;
  const [activeStep, setActiveStep] = useState(1);

  const currentImage = stepImages[activeStep] || quality.image;

  return (
    <section className="bg-[#08182b] text-white py-12 sm:py-16 lg:py-20 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-6">
            <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-1">
              {quality.kicker}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight font-serif">
              {quality.title}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {quality.desc}
            </p>
          </div>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column Image with Swapping */}
          <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-2xl border border-slate-800 aspect-[4/3] lg:aspect-auto relative group bg-slate-900">
            <img
              key={activeStep}
              src={currentImage}
              alt={`Quality preparation step ${activeStep}`}
              className="w-full h-full object-cover transition-all duration-500 animate-fade-in"
            />
            {/* Step badge overlay */}
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/20 shadow">
              Step {activeStep}: {quality.steps.find((s) => s.num === activeStep)?.title}
            </div>
            <div className="absolute bottom-4 right-4 bg-[#e05638] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow">
              ⇄ Click steps to swap view
            </div>
          </div>

          {/* Right Column 7 Steps Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quality.steps.map((step) => {
              const isFull = step.num === 7;
              const isActive = activeStep === step.num;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(step.num)}
                  className={`border rounded-xl p-4 flex items-start gap-3.5 cursor-pointer transition-all duration-200 ${
                    isFull ? "sm:col-span-2" : ""
                  } ${
                    isActive
                      ? "bg-[#0d2e50] border-[#e05638] shadow-lg ring-1 ring-[#e05638]"
                      : "bg-[#0d223a] border-slate-800 hover:border-slate-600 hover:bg-[#0d2a48]"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full font-black text-xs flex items-center justify-center shrink-0 shadow transition-colors ${
                      isActive
                        ? "bg-[#e05638] text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div>
                    <h3
                      className={`font-extrabold text-sm leading-snug ${
                        isActive ? "text-white" : "text-slate-200"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
