"use client";

import React from "react";
import { stages, bookings } from "@/lib/data";
import { Hero } from "@/components/common/CommonUI";

export function BookingList() {
  return (
    <main>
      <Hero stage={stages[0]} />
      <div className="notice">
        <b>▱</b>
        <span>
          <strong>Your next delivery is confirmed</strong>
          <small>
            Garden wedding · 14 November · arrival window 10:00am–12:00pm
          </small>
        </span>
        <a href="/order-tracking">View tracking →</a>
      </div>
      <div className="metrics">
        <div>
          <span>▦</span>
          <p>
            Upcoming<b>2</b>
            <small>Next: 14 Nov</small>
          </p>
        </div>
        <div>
          <span>◇</span>
          <p>
            Active hires<b>1</b>
            <small>Out for delivery</small>
          </p>
        </div>
        <div>
          <span>↻</span>
          <p>
            Return due<b>0</b>
            <small>No overdue items</small>
          </p>
        </div>
        <div>
          <span>▭</span>
          <p>
            Balance due<b>$1,240</b>
            <small>Due 30 Oct</small>
          </p>
        </div>
      </div>
      <section className="card booking-panel">
        <div className="section-head">
          <div>
            <div className="eyebrow">All rental orders</div>
            <h2>Bookings</h2>
          </div>
          <div className="tabs">
            <button className="selected">
              Upcoming <b>2</b>
            </button>
            <button>Active</button>
            <button>Completed</button>
            <button>Cancelled</button>
          </div>
        </div>
        <div className="filters">
          <label>
            ⌕ <input placeholder="Search booking or event" />
          </label>
          <button>All statuses⌄</button>
          <button>All dates⌄</button>
        </div>
        <div className="booking-grid">
          {bookings.map((b, i) => (
            <article className="booking-card" key={b.ref}>
              <div className={`event-photo photo-${i + 1}`}>
                <span className={`status ${b.tone}`}>{b.status}</span>
              </div>
              <div className="booking-body">
                <h3>{b.title}</h3>
                <b className="reference">{b.ref}</b>
                <p>▦ &nbsp;{b.date}</p>
                <p>⌖ &nbsp;{b.place}</p>
                <footer>
                  <strong>{b.money}</strong>
                  <a
                    href={
                      i === 0
                        ? "/booking-details"
                        : i === 2
                        ? "/repeat-booking"
                        : "/booking-details"
                    }
                  >
                    {i === 2 ? "Repeat booking" : "View booking"} →
                  </a>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
