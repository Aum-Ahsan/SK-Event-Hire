"use client";

import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export function LegalPage({ kind }: { kind: string }) {
  const map: Record<string, [string, string, string]> = {
    "rental-terms": [
      "Rental Terms & Conditions",
      "Standard equipment hire agreement",
      "These terms govern all event equipment rentals, delivery services, customer collections, security bonds and hire obligations with SK Event Hire.",
    ],
    "payment-policy": [
      "Payment & Deposit Policy",
      "Payment schedules, bonds and receipts",
      "Details regarding deposit requirements, final balance due dates, approved payment methods, bank transfers and security bond releases.",
    ],
    privacy: [
      "Privacy Policy",
      "How we collect and protect your data",
      "We respect your privacy and only use personal information to fulfill quotations, bookings, logistics updates and customer service requests.",
    ],
    "cancellation-policy": [
      "Cancellation & Refund Policy",
      "Changing or cancelling a booking",
      "Understand notice periods, cancellation fee tiers, non-refundable custom items and refund processing timelines.",
    ],
  };
  const d = map[kind] || map["rental-terms"];
  return (
    <div className="public-site">
      <PublicHeader />
      <main className="public-main">
        <section className="simple-hero">
          <div className="eyebrow">Legal & Operations</div>
          <h1>{d[0]}</h1>
          <p>{d[2]}</p>
        </section>
        <section className="public-section legal-content">
          <article className="legal-article">
            <h2>1. Introduction</h2>
            <p>
              This agreement applies to all equipment, furniture, marquees, lighting
              and accessories supplied by SK Event Hire for event use across
              Victoria.
            </p>
            <h2>2. Quotations and Booking Confirmation</h2>
            <p>
              Quotations are valid for 7 business days unless specified otherwise.
              Stock is only allocated once the requested deposit is received and
              confirmed by our operations team.
            </p>
            <h2>3. Delivery, Setup and Access</h2>
            <p>
              Customers must ensure clear, safe and uninterrupted access to the venue.
              Any delays, stairs or long carries not disclosed during quotation may
              incur additional labour charges.
            </p>
            <h2>4. Care, Bond and Returns</h2>
            <p>
              Equipment must be kept clean, dry and undamaged throughout the hire
              period. Security bonds are refunded within 3–5 business days following
              post-hire warehouse inspection.
            </p>
          </article>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
