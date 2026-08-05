"use client";

import React, { useState } from "react";

export function ContactDeliverySection() {
  const [postcode, setPostcode] = useState("3121");
  const [area, setArea] = useState("Enter your postcode to check delivery");
  const checkArea = () =>
    setArea(
      /^(3\d{3})$/.test(postcode)
        ? postcode === "3121"
          ? "Yes, we deliver to Richmond 3121."
          : "Your suburb is within our Melbourne quotation area."
        : "Enter a valid four-digit Victorian postcode."
    );

  return (
    <section id="delivery-area" className="delivery-check editorial-section">
      <div>
        <span>DELIVERY COVERAGE</span>
        <h2>Do we deliver to your event?</h2>
        <p>
          Enter your suburb or postcode. Final transport pricing depends on access, crew and timing.
        </p>
        <label>
          <input
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            aria-label="Postcode"
          />
          <button onClick={checkArea}>Check area</button>
        </label>
        <strong>{area}</strong>
      </div>
      <div className="area-results">
        <article className="green">
          <b>✓ Yes, we deliver to Richmond 3121.</b>
          <small>Standard metropolitan delivery quotation available.</small>
        </article>
        <article className="yellow">
          <b>Outer Melbourne</b>
          <small>
            We may deliver to Mornington 3931. Event-specific quotation required.
          </small>
        </article>
        <article>
          <b>Outside our regular delivery area</b>
          <small>Contact us to discuss regional Victoria logistics.</small>
        </article>
      </div>
    </section>
  );
}
