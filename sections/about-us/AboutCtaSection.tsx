"use client";

import React from "react";
import aboutData from "@/data/pages/about.json";

export function AboutCtaSection() {
  const cta = aboutData.cta;

  return (
    <section className="bg-[#f6f3eb] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-slate-200/80 bg-white shadow-xl">
          {/* Left Side Photo */}
          <div className="lg:col-span-6 relative aspect-[16/9] lg:aspect-auto">
            <img
              src={cta.image}
              alt="Planners reviewing event details"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side Content & Buttons */}
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center bg-[#fcfbfa]">
            <span className="text-[#e05638] font-bold text-xs tracking-widest uppercase block mb-2">
              {cta.kicker}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#082b50] mb-4 leading-tight font-serif">
              {cta.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
              {cta.desc}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/request-quote"
                style={{ color: "#ffffff" }}
                className="px-6 py-3.5 rounded-xl bg-[#e05638] hover:bg-[#cb472b] font-bold text-sm shadow-md transition-all transform hover:-translate-y-0.5"
              >
                Request a quote <span className="ml-1 text-base">→</span>
              </a>
              <a
                href="/contact"
                style={{ color: "#082b50" }}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 font-bold text-sm shadow-sm transition-all transform hover:-translate-y-0.5"
              >
                Meet with a planner
              </a>
            </div>

            <div className="pt-6">
              <a
                href="/products"
                className="text-xs sm:text-sm font-bold text-[#e05638] hover:underline inline-flex items-center gap-1"
              >
                Or browse all hire products <span className="text-base">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
