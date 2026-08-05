"use client";

import React from "react";
import { stages, items } from "@/lib/data";
import { Hero, SummaryStrip, Info, Timeline } from "@/components/common/CommonUI";

export function Details() {
  const s = stages[1];
  return (
    <main>
      <Hero stage={s} />
      <SummaryStrip />
      <div className="detail-actions">
        <a href="/change-request">Request a change</a>
        <a className="danger-link" href="/cancellation-request">
          Request cancellation
        </a>
        <a className="primary" href="/order-tracking">
          Track order →
        </a>
      </div>
      <div className="detail-grid">
        <section className="card wide">
          <div className="event-banner">
            <div>
              <span>Everything is on track</span>
              <h2>Garden wedding</h2>
              <p>
                Equipment is allocated. Warehouse preparation begins 9 November.
              </p>
            </div>
          </div>
          <div className="card-section">
            <div className="eyebrow">Booking items</div>
            <h2>Allocated equipment</h2>
            {items.map((x) => (
              <div className="item-row" key={x[0]}>
                <i>□</i>
                <span>
                  <b>{x[0]}</b>
                  <small>{x[1]}</small>
                </span>
                <strong>{x[2]}</strong>
              </div>
            ))}
            <div className="total">
              <span>Total including GST</span>
              <b>$3,840.00</b>
            </div>
          </div>
        </section>
        <aside className="side-stack">
          <section className="card card-section">
            <div className="eyebrow">Rental dates</div>
            <h2>Event schedule</h2>
            <Info label="Delivery" value="14 Nov · 10:00am–12:00pm" />
            <Info label="Event" value="14 Nov · 4:00pm–11:30pm" />
            <Info label="Collection" value="15 Nov · 9:00am–11:00am" />
          </section>
          <section className="card card-section">
            <div className="eyebrow">Payment</div>
            <h2>$1,240.00 due</h2>
            <p className="muted">Deposit received $1,280 · Balance due 30 October</p>
            <button className="primary full">Pay balance securely</button>
          </section>
          <section className="card card-section">
            <div className="eyebrow">Documents</div>
            <Info label="Booking confirmation" value="PDF · 24 July" />
            <Info label="Tax invoice" value="PDF · $3,840" />
          </section>
        </aside>
      </div>
      <section className="card timeline-card">
        <div>
          <div className="eyebrow">Payment and order timeline</div>
          <h2>Booking progress</h2>
        </div>
        <Timeline compact />
      </section>
    </main>
  );
}
