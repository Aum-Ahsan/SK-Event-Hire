"use client";

import React, { useState } from "react";
import aboutData from "@/data/pages/about.json";

export function AboutStorySection() {
  const story = aboutData.story;
  const [mainImg, setMainImg] = useState(story.mainImage);
  const [secondaryImg, setSecondaryImg] = useState(story.topImage);

  const swapImages = () => {
    setMainImg(secondaryImg);
    setSecondaryImg(mainImg);
  };

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column Image Collage with Swapping */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
            {/* Main Tall Image */}
            <div
              onClick={swapImages}
              className="group sm:col-span-7 rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[3/4] cursor-pointer relative"
              title="Click to swap images"
            >
              <img
                src={mainImg}
                alt="Chair inspection and preparation"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur text-white text-[11px] font-bold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 shadow">
                <span>⇄</span> Click to swap image
              </div>
            </div>

            {/* Right Stack */}
            <div className="sm:col-span-5 flex flex-col justify-between gap-4">
              <div
                onClick={swapImages}
                className="group rounded-2xl overflow-hidden shadow-sm border border-slate-200 aspect-[4/3] cursor-pointer relative"
                title="Click to swap images"
              >
                <img
                  src={secondaryImg}
                  alt="Outdoor event dining setup"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute bottom-2 right-2 bg-[#e05638] text-white w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow group-hover:scale-110 transition-transform">
                  ⇄
                </div>
              </div>

              {/* Dark Navy Badge Card */}
              <div className="bg-[#08182b] text-white p-5 rounded-2xl border border-slate-800 flex items-center justify-center text-center shadow-sm">
                <span className="font-mono font-bold text-xs tracking-wider uppercase text-slate-200">
                  {story.badgeText}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-1">
                {story.kicker}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#082b50] leading-tight font-serif">
                {story.title}
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {story.p1}
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {story.p2}
            </p>

            {/* Amber Founder Story Disclaimer Callout Box */}
            <div className="bg-[#fffbeb] border border-[#fcd34d] rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm">
              <span className="w-5 h-5 rounded-full bg-[#fef3c7] border border-[#f59e0b] text-[#b45309] font-bold flex items-center justify-center shrink-0 mt-0.5">
                ⓘ
              </span>
              <div>
                <h4 className="font-bold text-[#92400e] text-xs sm:text-sm">
                  {story.disclaimerTitle}
                </h4>
                <p className="text-[#a16207] text-xs mt-1 leading-relaxed">
                  {story.disclaimerText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
