"use client";

import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { ContactHeroSection } from "@/sections/contact/ContactHeroSection";
import { ContactOptionsSection } from "@/sections/contact/ContactOptionsSection";
import { ContactFormSection } from "@/sections/contact/ContactFormSection";
import { ContactDeliverySection } from "@/sections/contact/ContactDeliverySection";
import { ContactLocationSection } from "@/sections/contact/ContactLocationSection";
import { ContactTradingHoursSection } from "@/sections/contact/ContactTradingHoursSection";
import { ContactFaqSection } from "@/sections/contact/ContactFaqSection";
import { ContactBottomCtaSection } from "@/sections/contact/ContactBottomCtaSection";

export function ContactPage() {
  return (
    <div className="public-site contact-editorial">
      <PublicHeader active="Contact" />
      <main>
        <ContactHeroSection />
        <ContactOptionsSection />
        <ContactFormSection />
        <ContactDeliverySection />
        <ContactLocationSection />
        <ContactTradingHoursSection />
        <ContactFaqSection />
        <ContactBottomCtaSection />
      </main>
      <PublicFooter />
    </div>
  );
}
