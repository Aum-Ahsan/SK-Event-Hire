"use client";

import React from "react";
import { Stage, stages, categories, quoteSteps } from "@/lib/data";

export function Hero({ stage }: { stage: Stage }) {
  return (
    <>
      <div className="crumb">
        Bookings <span>›</span> {stage.title}
      </div>
      <section className="page-hero">
        <div>
          <div className="eyebrow">{stage.eyebrow}</div>
          <h1>{stage.title}</h1>
          <p>{stage.description}</p>
        </div>
        {stage.step && <div className="step-pill">{stage.step}</div>}
      </section>
    </>
  );
}

export function SummaryStrip() {
  return (
    <div className="summary-strip">
      <div>
        <span>BOOKING</span>
        <b>SK-261114-042</b>
      </div>
      <div>
        <span>EVENT</span>
        <b>Garden wedding</b>
      </div>
      <div>
        <span>RENTAL</span>
        <b>14–15 Nov 2026</b>
      </div>
      <div>
        <span>STATUS</span>
        <b className="good">Confirmed</b>
      </div>
    </div>
  );
}

export function FooterActions({ stage, next }: { stage: Stage; next?: string }) {
  if (!stage.primary) return null;
  return (
    <div className="footer-actions">
      <a
        className="secondary"
        href={
          stage.secondary === "Back to booking" ||
          stage.secondary === "View booking"
            ? "/booking-details"
            : "/bookings"
        }
      >
        {stage.secondary}
      </a>
      <a className="primary" href={next ? `/${next}` : "/bookings"}>
        {stage.primary} <span>→</span>
      </a>
    </div>
  );
}

export function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="info">
      <small>{label}</small>
      <b>{value}</b>
    </div>
  );
}

export function Choice({
  icon,
  title,
  text,
  checked,
}: {
  icon: string;
  title: string;
  text: string;
  checked?: boolean;
}) {
  return (
    <label className={`choice ${checked ? "checked" : ""}`}>
      <input type="checkbox" defaultChecked={checked} />
      <i>{icon}</i>
      <span>
        <b>{title}</b>
        <small>{text}</small>
      </span>
      <em>{checked ? "✓" : ""}</em>
    </label>
  );
}

export function Field({
  label,
  value,
  wide,
  area,
}: {
  label: string;
  value?: string;
  wide?: boolean;
  area?: boolean;
}) {
  return (
    <label className={wide ? "wide-field" : ""}>
      <span>{label}</span>
      {area ? <textarea defaultValue={value} /> : <input defaultValue={value} />}
    </label>
  );
}

export function ReviewBlock({
  title,
  rows,
}: {
  title: string;
  rows: [string, string, string?][];
}) {
  return (
    <section className="review-block">
      <h3>{title}</h3>
      {rows.map((r) => (
        <div key={r[0]}>
          <span>{r[0]}</span>
          <b>{r[1]}</b>
          {r[2] && <em>{r[2]}</em>}
        </div>
      ))}
    </section>
  );
}

export function Result({ type }: { type: "change" | "cancel" }) {
  const s = type === "change" ? stages[5] : stages[8];
  return (
    <main className="flow">
      <Hero stage={s} />
      <section className={`card result-card ${type}`}>
        <div className="result-icon">{type === "change" ? "✓" : "✓"}</div>
        <div className="eyebrow">
          {type === "change"
            ? "Reference CR-260724-018"
            : "Reference CN-260724-006"}
        </div>
        <h2>
          {type === "change"
            ? "Request submitted successfully"
            : "Cancellation complete"}
        </h2>
        <p>
          {type === "change"
            ? "Customer Care will check availability, pricing and the requested delivery window. We’ll notify you by email, SMS and in-app message."
            : "A $2,960.00 refund has been initiated to Visa ending 4821. Allow 3–5 business days for your bank to process it."}
        </p>
        <div className="result-facts">
          <Info label="Booking" value="SK-261114-042" />
          <Info
            label={type === "change" ? "Current status" : "Refund"}
            value={type === "change" ? "Confirmed · unchanged" : "$2,960.00"}
          />
          <Info
            label={type === "change" ? "Response by" : "Cancellation fee"}
            value={type === "change" ? "24 Jul · 5:00pm" : "$880.00"}
          />
        </div>
      </section>
      <FooterActions stage={s} />
    </main>
  );
}

export function Timeline({ compact = false }: { compact?: boolean }) {
  const steps = [
    ["Confirmed", "Quote accepted and deposit received", "18 Jul · 2:43pm", "done"],
    ["Preparing", "Picking and quality checks underway", "Today · 9:10am", "current"],
    ["Ready", "Packed and ready for dispatch", "13 Nov · expected", ""],
    ["Out for delivery", "Driver en route to Richmond", "14 Nov · 10am–12pm", ""],
    ["On hire", "Rental period in progress", "14–15 Nov", ""],
    ["Return due", "Collection booked", "15 Nov · 9am–11am", ""],
    ["Returned", "Inspection and completion", "After return", ""],
  ];
  return (
    <div className={`tracking-timeline ${compact ? "compact" : ""}`}>
      {steps.map((x, i) => (
        <div className={x[3]} key={x[0]}>
          <i>
            {x[3] === "done" ? "✓" : x[3] === "current" ? "●" : i + 1}
          </i>
          <span>
            <b>{x[0]}</b>
            <small>{x[1]}</small>
          </span>
          <em>{x[2]}</em>
        </div>
      ))}
    </div>
  );
}

export function CategoryCards({ limit }: { limit?: number }) {
  return (
    <div className="public-card-grid">
      {categories.slice(0, limit || categories.length).map((x) => (
        <a
          className="public-product"
          href={`/products#${x[0].toLowerCase().replaceAll(" ", "-")}`}
          key={x[0]}
        >
          <img src={x[2]} alt={`${x[0]} available for event hire`} />
          <h3>{x[0]}</h3>
          <p>{x[1]}</p>
        </a>
      ))}
    </div>
  );
}

export function QuoteProgress({ current }: { current: number }) {
  return (
    <div className="quote-progress">
      <div>
        <span>New quotation</span>
        <b>Step {current} of 11</b>
      </div>
      <div className="progress-track">
        <i style={{ width: `${(current / 11) * 100}%` }} />
      </div>
      <small>
        {current < 11
          ? `${11 - current} steps remaining · Your progress is saved`
          : "Submitted successfully"}
      </small>
    </div>
  );
}

export function QuoteHero({ current }: { current: number }) {
  const q = quoteSteps[current - 1];
  return (
    <>
      <div className="crumb">
        Quotes <span>›</span> Create new quotation
      </div>
      <section className="page-hero quote-hero">
        <div>
          <div className="eyebrow">{q[1]}</div>
          <h1>{q[2]}</h1>
          <p>{q[3]}</p>
        </div>
        <div className="step-pill">Step {current} of 11</div>
      </section>
      <QuoteProgress current={current} />
    </>
  );
}

export function QuoteActions({ current }: { current: number }) {
  if (current === 11)
    return (
      <div className="footer-actions">
        <a className="secondary" href="/bookings">
          Back to account
        </a>
        <a className="primary" href="/create-quote-01">
          Create another quote <span>→</span>
        </a>
      </div>
    );
  const prev =
    current === 1
      ? "/bookings"
      : `/create-quote-${String(current - 1).padStart(2, "0")}`;
  const next = `/create-quote-${String(current + 1).padStart(2, "0")}`;
  return (
    <div className="footer-actions quote-actions">
      <a className="secondary" href={prev}>
        {current === 1 ? "Save & exit" : "Back"}
      </a>
      <a className="primary" href={next}>
        {current === 10 ? "Submit quotation request" : "Save & continue"}{" "}
        <span>→</span>
      </a>
    </div>
  );
}

export function ProductLine({
  name,
  detail,
  qty,
  price,
}: {
  name: string;
  detail: string;
  qty: string;
  price: string;
}) {
  return (
    <div className="quote-product">
      <i>□</i>
      <span>
        <b>{name}</b>
        <small>{detail}</small>
      </span>
      <label>
        Qty
        <input defaultValue={qty} />
      </label>
      <strong>{price}</strong>
    </div>
  );
}
