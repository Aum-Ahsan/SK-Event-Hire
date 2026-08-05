"use client";

import React from "react";
import { quotationStages } from "@/lib/data";
import { SummaryStrip, ReviewBlock, ProductLine, Choice, Info } from "@/components/common/CommonUI";

export function QuotationFlow({ path }: { path: string }) {
  const idx = Math.max(0, quotationStages.findIndex((x) => x[0] === path));
  const s = quotationStages[idx];
  const next = quotationStages[Math.min(idx + 1, quotationStages.length - 1)][0];
  return (
    <main className="flow">
      <div className="crumb">
        Quotes <span>›</span> {s[1]}
      </div>
      <section className="page-hero">
        <div>
          <div className="eyebrow">{s[1]}</div>
          <h1>{s[2]}</h1>
          <p>{s[3]}</p>
        </div>
        <div className="step-pill">
          {idx + 1} of {quotationStages.length}
        </div>
      </section>
      <SummaryStrip />
      <section
        className={`card flow-card ${
          path === "quotation-result" ? "result-card" : ""
        }`}
      >
        {path === "quotation-result" ? (
          <div className="quote-result">
            <div className="result-icon">✓</div>
            <div className="eyebrow">Booking SK-261114-042</div>
            <h2>Deposit received and stock allocated</h2>
            <p>
              Your confirmation, tax invoice and rental agreement are ready in
              your account.
            </p>
            <div className="result-facts">
              <Info label="Deposit" value="$1,280.00 paid" />
              <Info label="Delivery" value="14 Nov · 10am–12pm" />
              <Info label="Status" value="Confirmed" />
            </div>
          </div>
        ) : (
          <>
            <div className="review-grid">
              <ReviewBlock
                title="Event & rental"
                rows={[
                  ["Event", "Garden wedding"],
                  ["Date", "14–15 November 2026"],
                  ["Venue", "Richmond Town Hall"],
                  ["Guests", "80"],
                ]}
              />
              <ReviewBlock
                title="Quotation summary"
                rows={[
                  ["Quote", "Q-260724-084"],
                  ["Items", "93 hire items"],
                  ["Services", "Delivery, setup & collection"],
                  ["Valid until", "31 July 2026"],
                ]}
              />
            </div>
            <div className="quote-products compact-products">
              <ProductLine
                name="Bentwood Chairs"
                detail="Natural white"
                qty="80"
                price="$960.00"
              />
              <ProductLine
                name="Rustic Timber Tables"
                detail="1.8 metre"
                qty="9"
                price="$1,080.00"
              />
              <ProductLine
                name="Festoon Light Sets"
                detail="Warm white"
                qty="4"
                price="$360.00"
              />
            </div>
            <div className="charge-table">
              <div>
                <span>Hire & services</span>
                <b>$3,490.91</b>
              </div>
              <div>
                <span>GST</span>
                <b>$349.09</b>
              </div>
              <div className="grand">
                <span>Total</span>
                <b>$3,840.00</b>
              </div>
            </div>
            {idx > 0 && (
              <Choice
                checked
                icon="✓"
                title={
                  idx === 4 ? "Use Visa ending 4821" : "I confirm these details"
                }
                text="I understand availability and payment must be confirmed before this becomes a booking."
              />
            )}
          </>
        )}
      </section>
      <div className="footer-actions">
        <a
          className="secondary"
          href={idx === 0 ? "/quotes" : `/${quotationStages[idx - 1][0]}`}
        >
          Back
        </a>
        <a className="primary" href={`/${next}`}>
          {idx === quotationStages.length - 2
            ? "View confirmed booking"
            : idx === 4
            ? "Pay $1,280 deposit"
            : "Continue"}{" "}
          →
        </a>
      </div>
    </main>
  );
}
