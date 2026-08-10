"use client";

import React from "react";
import aboutData from "@/data/pages/about.json";

export function AboutApproachSection() {
  const app = aboutData.approach;

  return (
    <section className="bg-[#eef7f4] py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column Content & 2x2 Feature Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-1">
                {app.kicker}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#082b50] leading-tight font-serif mb-3">
                {app.title}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {app.desc}
              </p>
            </div>

            {/* 2x2 Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {app.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-emerald-200/80 rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <span className="text-emerald-700 text-base mb-2 block">
                      {idx === 0 ? "🔑" : idx === 1 ? "📦" : idx === 2 ? "🧼" : "♻️"}
                    </span>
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

            {/* Verified Claims Banner Box */}
            <div className="bg-[#e7f5ef] border border-[#a8e2cc] rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm">
              <span className="w-5 h-5 rounded-full bg-[#15765f] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                🍃
              </span>
              <div>
                <h4 className="font-bold text-[#15765f] text-xs sm:text-sm">
                  {app.disclaimerTitle}
                </h4>
                <p className="text-[#13614e] text-xs mt-1 leading-relaxed">
                  {app.disclaimer}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column Image */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 aspect-[4/3] bg-slate-100">
              <img
                src={app.image}
                alt="Truck loading reusable transport crates"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
