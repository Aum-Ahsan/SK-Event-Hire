"use client";

import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { HomeHeroSection } from "@/sections/home/HomeHeroSection";
import { HomePlanningSearchSection } from "@/sections/home/HomePlanningSearchSection";
import { HomeMiniBenefitsSection } from "@/sections/home/HomeMiniBenefitsSection";
import { HomeBrowseRangeSection } from "@/sections/home/HomeBrowseRangeSection";
import { HomePlanByOccasionSection } from "@/sections/home/HomePlanByOccasionSection";
import { HomeCustomerFavouritesSection } from "@/sections/home/HomeCustomerFavouritesSection";
import { HomeServicesSection } from "@/sections/home/HomeServicesSection";
import { HomeProcessSection } from "@/sections/home/HomeProcessSection";
import { HomeGuidanceSection } from "@/sections/home/HomeGuidanceSection";
import { HomeInspirationSection } from "@/sections/home/HomeInspirationSection";
import { HomeReviewsSection } from "@/sections/home/HomeReviewsSection";
import { HomeServiceAreaSection } from "@/sections/home/HomeServiceAreaSection";
import { HomePlanningTipsSection } from "@/sections/home/HomePlanningTipsSection";
import { HomeFaqSection } from "@/sections/home/HomeFaqSection";
import { HomeReadyBannerSection } from "@/sections/home/HomeReadyBannerSection";

export function PublicHome() {
  return (
    <div className="public-site home-v4">
      <PublicHeader active="Home" />
      <main>
        <HomeHeroSection />
        <HomePlanningSearchSection />
        <HomeMiniBenefitsSection />
        <HomeBrowseRangeSection />
        <HomePlanByOccasionSection />
        <HomeCustomerFavouritesSection />
        <HomeServicesSection />
        <HomeProcessSection />
        <HomeGuidanceSection />
        <HomeInspirationSection />
        <HomeReviewsSection />
        <HomeServiceAreaSection />
        <HomePlanningTipsSection />
        <HomeFaqSection />
        <HomeReadyBannerSection />
      </main>
      <PublicFooter />
    </div>
  );
}
