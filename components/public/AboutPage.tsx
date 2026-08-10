"use client";

import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/common/Seo";
import { CONFIG } from "@/config/config";
import aboutData from "@/data/pages/about.json";

import { AboutHeroSection } from "@/sections/about-us/AboutHeroSection";
import { AboutStorySection } from "@/sections/about-us/AboutStorySection";
import { AboutPromiseSection } from "@/sections/about-us/AboutPromiseSection";
import { AboutValuesSection } from "@/sections/about-us/AboutValuesSection";
import { AboutQualitySection } from "@/sections/about-us/AboutQualitySection";
import { AboutSafetySection } from "@/sections/about-us/AboutSafetySection";
import { AboutTeamSection } from "@/sections/about-us/AboutTeamSection";
import { AboutServiceAreaSection } from "@/sections/about-us/AboutServiceAreaSection";
import { AboutApproachSection } from "@/sections/about-us/AboutApproachSection";
import { AboutCtaSection } from "@/sections/about-us/AboutCtaSection";

export function AboutPage() {
  return (
    <div
      className="public-site min-h-screen flex flex-col bg-white"
      style={{
        fontFamily: CONFIG.typography.fontFamily.secondary,
        color: CONFIG.colors.text.primary,
      }}
    >
      <Seo
        title={aboutData.meta?.title}
        description={aboutData.meta?.description}
        keywords={aboutData.meta?.keywords}
      />

      <PublicHeader active="About" />

      <main className="flex-1">
        {/* Section 1: Hero */}
        <AboutHeroSection />

        {/* Section 2: Our Story */}
        <AboutStorySection />

        {/* Section 3: Our Customer Promise */}
        <AboutPromiseSection />

        {/* Section 4: How We Show Up / The Way We Work */}
        <AboutValuesSection />

        {/* Section 5: Quality & Cleaning (Dark Navy Section) */}
        <AboutQualitySection />

        {/* Section 6: Safety & Setup */}
        <AboutSafetySection />

        {/* Section 7: Meet The People Behind Your Event */}
        <AboutTeamSection />

        {/* Section 8: Service Area */}
        <AboutServiceAreaSection />

        {/* Section 9: Our Working Approach */}
        <AboutApproachSection />

        {/* Section 10: Bottom CTA */}
        <AboutCtaSection />
      </main>

      <PublicFooter />
    </div>
  );
}

export { AboutPage as AboutUsPage };
