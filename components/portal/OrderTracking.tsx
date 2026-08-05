"use client";

import React from "react";
import { stages } from "@/lib/data";
import { Hero, SummaryStrip, FooterActions, Info, Timeline } from "@/components/common/CommonUI";

export function OrderTracking() {
  const s = stages[11];
  return (
    <main>
      <Hero stage={s} />
      <SummaryStrip />
      <section className="tracking-layout">
        <div className="card tracking-main">
          <div className="tracking-map">
            <div className="route-line"></div>
            <span className="warehouse">SK</span>
            <span className="truck">▱</span>
            <span className="venue">⌂</span>
            <div className="eta">
              <small>ESTIMATED ARRIVAL</small>
              <b>14 Nov · 10:45am</b>
              <span>Within your 10am–12pm window</span>
            </div>
          </div>
          <div className="card-section">
            <h2>Order journey</h2>
            <Timeline />
          </div>
        </div>
        <aside className="side-stack">
          <section className="card card-section">
            <div className="eyebrow">Current update</div>
            <h2>Preparation started</h2>
            <p className="muted">
              Warehouse team is picking your allocated equipment. Quality checks and
              protective packing follow.
            </p>
            <Info label="Last updated" value="Today · 9:10am" />
            <Info label="Next update" value="Ready for dispatch" />
          </section>
          <section className="card card-section">
            <div className="eyebrow">Delivery</div>
            <h2>Richmond Town Hall</h2>
            <Info label="Window" value="14 Nov · 10am–12pm" />
            <Info label="Access" value="Rear loading entrance" />
            <Info label="Event contact" value="Alex · 0412 345 678" />
            <button className="secondary full">Update access details</button>
          </section>
        </aside>
      </section>
      <FooterActions stage={s} />
    </main>
  );
}
