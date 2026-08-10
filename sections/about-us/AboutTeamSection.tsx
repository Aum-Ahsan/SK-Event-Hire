"use client";

import React from "react";
import aboutData from "@/data/pages/about.json";

export function AboutTeamSection() {
  const team = aboutData.team;

  return (
    <section className="bg-[#f6f3eb] py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-[#e05638] font-bold text-xs sm:text-sm tracking-widest uppercase block mb-1">
            {team.kicker}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#082b50] leading-tight font-serif mb-2">
            {team.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {team.subtitle}
          </p>
        </div>

        {/* 3 Profile Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {team.members.map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between"
            >
              {/* Photo */}
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                <img
                  src={member.image}
                  alt={member.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[#e05638] font-bold text-[11px] uppercase tracking-wider block mb-1">
                    {member.kicker}
                  </span>
                  <h3 className="font-extrabold text-[#082b50] text-lg mb-2">
                    {member.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {member.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 italic leading-snug">
                  {member.note}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Green Disclaimer Banner */}
        <div className="bg-[#e7f5ef] border border-[#a8e2cc] rounded-xl p-3.5 flex items-center gap-3 text-xs sm:text-sm text-[#15765f] max-w-4xl mx-auto">
          <span className="w-5 h-5 rounded-full bg-[#15765f] text-white font-bold text-xs flex items-center justify-center shrink-0">
            ✓
          </span>
          <p className="font-semibold text-xs sm:text-sm">
            {team.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
