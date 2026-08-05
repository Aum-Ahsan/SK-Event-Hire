"use client";

import React from "react";
import { stages, items } from "@/lib/data";
import { Hero, SummaryStrip, FooterActions, Choice, Field, ReviewBlock } from "@/components/common/CommonUI";

export function ChangeSelect() {
  const s = stages[2];
  return (
    <main className="flow">
      <Hero stage={s} />
      <SummaryStrip />
      <section className="card flow-card">
        <h2>Select change type</h2>
        <p className="muted">You can request several changes together.</p>
        <div className="choice-grid">
          <Choice
            checked
            icon="▦"
            title="Event or rental dates"
            text="Change event, delivery, collection or return timing."
          />
          <Choice
            icon="＋"
            title="Item quantities"
            text="Increase or decrease quantities already booked."
          />
          <Choice
            icon="□"
            title="Add, swap or remove items"
            text="Request different equipment, style or variant."
          />
          <Choice
            checked
            icon="▱"
            title="Delivery or collection"
            text="Change address, access notes, timing or method."
          />
        </div>
        <div className="tip">
          <b>What happens next?</b>
          <p>
            Your current booking stays confirmed. We check stock, price and
            logistics before sending a decision.
          </p>
        </div>
      </section>
      <FooterActions stage={s} next="change-details" />
    </main>
  );
}

export function ChangeDetails() {
  const s = stages[3];
  return (
    <main className="flow">
      <Hero stage={s} />
      <SummaryStrip />
      <section className="card flow-card">
        <div className="form-section">
          <div>
            <b className="number">1</b>
            <h2>Event and rental dates</h2>
          </div>
          <div className="form-grid">
            <Field label="Event date" value="21 November 2026" />
            <Field label="Event time" value="4:00pm – 11:30pm" />
            <Field label="Delivery date" value="21 November 2026" />
            <Field label="Preferred window" value="10:00am – 12:00pm" />
            <Field label="Collection date" value="22 November 2026" />
            <Field label="Preferred window" value="9:00am – 11:00am" />
          </div>
        </div>
        <div className="form-section">
          <div>
            <b className="number">2</b>
            <h2>Delivery and access</h2>
          </div>
          <div className="form-grid">
            <Field
              wide
              label="Venue address"
              value="Richmond Town Hall, 333 Bridge Road, Richmond VIC 3121"
            />
            <Field
              wide
              area
              label="Updated access or logistics notes"
              value="Please use the rear loading entrance on Gleadell Street. Venue access is available from 9:30am."
            />
          </div>
        </div>
      </section>
      <FooterActions stage={s} next="change-review" />
    </main>
  );
}

export function ChangeReview() {
  const s = stages[4];
  return (
    <main className="flow">
      <Hero stage={s} />
      <SummaryStrip />
      <section className="card flow-card">
        <div className="review-grid">
          <ReviewBlock
            title="Requested timing"
            rows={[
              ["Event date", "21 November 2026", "was 14 November"],
              ["Delivery", "21 Nov · 10am–12pm"],
              ["Collection", "22 Nov · 9am–11am"],
            ]}
          />
          <ReviewBlock
            title="Updated logistics"
            rows={[
              ["Venue", "Richmond Town Hall"],
              ["Access", "Rear loading entrance"],
              ["Contact", "Alex Morgan · 0412 345 678"],
            ]}
          />
        </div>
        <div className="estimate">
          <div>
            <span>Current booking total</span>
            <b>$3,840.00</b>
          </div>
          <div>
            <span>Estimated difference</span>
            <b>To be confirmed</b>
          </div>
          <p>
            Prices may change after stock and delivery availability are rechecked.
          </p>
        </div>
        <Choice
          checked
          icon="✓"
          title="I understand this is a request"
          text="My existing booking stays unchanged until SK Event Hire approves the request and I accept any revised price."
        />
      </section>
      <FooterActions stage={s} next="change-result" />
    </main>
  );
}

export function CancellationRequest() {
  const s = stages[6];
  return (
    <main className="flow">
      <Hero stage={s} />
      <SummaryStrip />
      <section className="card flow-card">
        <div className="form-grid">
          <label className="wide-field">
            <span>Reason for cancellation</span>
            <select defaultValue="date">
              <option value="date">Event date or plans changed</option>
              <option>Venue is no longer available</option>
              <option>Budget changed</option>
              <option>Other</option>
            </select>
          </label>
          <Field
            wide
            area
            label="Tell us anything else (optional)"
            value="Our venue is no longer available on the planned date."
          />
        </div>
        <div className="policy-card">
          <div>
            <span>Estimated refund</span>
            <b>$2,960.00</b>
          </div>
          <div>
            <span>Cancellation charge</span>
            <b>$880.00</b>
          </div>
          <p>
            Based on cancellation 113 days before delivery. Final charges follow the
            rental cancellation policy and any non-refundable custom items.
          </p>
          <a href="#">Read cancellation policy →</a>
        </div>
      </section>
      <FooterActions stage={s} next="cancellation-review" />
    </main>
  );
}

export function CancellationReview() {
  const s = stages[7];
  return (
    <main className="flow">
      <Hero stage={s} />
      <SummaryStrip />
      <section className="card flow-card">
        <div className="review-grid">
          <ReviewBlock
            title="Cancellation details"
            rows={[
              ["Reason", "Event plans changed"],
              ["Submitted by", "Alex Morgan"],
              ["Effective", "Immediately after confirmation"],
            ]}
          />
          <ReviewBlock
            title="Refund destination"
            rows={[
              ["Method", "Visa ending 4821"],
              ["Refund amount", "$2,960.00"],
              ["Processing", "3–5 business days"],
            ]}
          />
        </div>
        <div className="charge-table">
          <div>
            <span>Total payments received</span>
            <b>$3,840.00</b>
          </div>
          <div>
            <span>Cancellation charge</span>
            <b>− $880.00</b>
          </div>
          <div className="grand">
            <span>Estimated refund</span>
            <b>$2,960.00</b>
          </div>
        </div>
        <Choice
          checked
          icon="!"
          title="I confirm this cancellation"
          text="I understand this action cannot be undone and the listed cancellation charge will apply."
        />
      </section>
      <FooterActions stage={s} next="cancellation-result" />
    </main>
  );
}

export function RepeatBooking({ review = false }: { review?: boolean }) {
  const s = review ? stages[10] : stages[9];
  return (
    <main className="flow">
      <Hero stage={s} />
      <section className="card flow-card">
        <div className="origin">
          <span>Copied from</span>
          <b>40th birthday · SK-251210-063</b>
          <em>Completed 11 December 2025</em>
        </div>
        {!review && (
          <div className="form-grid repeat-fields">
            <Field label="New event date" value="12 December 2026" />
            <Field label="Guest count" value="70" />
            <Field label="Delivery suburb" value="Brighton VIC 3186" />
            <Field label="Event type" value="Birthday celebration" />
          </div>
        )}
        <h2>{review ? "Copied items and latest pricing" : "Eligible items copied"}</h2>
        {items.slice(0, 3).map((x, i) => (
          <div className="item-row editable" key={x[0]}>
            <i>□</i>
            <span>
              <b>{x[0]}</b>
              <small>{x[1]}</small>
            </span>
            {review ? (
              <strong>{["$576.00", "$720.00", "$360.00"][i]}</strong>
            ) : (
              <label>
                Qty <input defaultValue={["48", "6", "4"][i]} />
              </label>
            )}
          </div>
        ))}
        {review && (
          <>
            <div className="availability">
              <b>✓ All selected items are available</b>
              <span>Availability checked 24 Jul at 11:42am</span>
            </div>
            <div className="total">
              <span>Estimated total including delivery & GST</span>
              <b>$3,960.00</b>
            </div>
          </>
        )}
      </section>
      <FooterActions stage={s} next={review ? "bookings" : "repeat-review"} />
    </main>
  );
}
