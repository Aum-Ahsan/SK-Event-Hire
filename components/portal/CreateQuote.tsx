"use client";

import React from "react";
import { QuoteHero, QuoteActions, Field, Choice, ProductLine, ReviewBlock, Info } from "@/components/common/CommonUI";

export function CreateQuote({ current }: { current: number }) {
  let body: React.ReactNode;
  if (current === 1)
    body = (
      <>
        <div className="form-grid">
          <Field label="Event name" value="Alex & Jordan’s garden wedding" />
          <Field label="Event type" value="Wedding reception" />
          <Field label="Estimated guest count" value="80" />
          <Field label="Budget range" value="$3,000 – $5,000" />
          <Field
            wide
            area
            label="Brief event description"
            value="An outdoor garden reception with a relaxed, warm-white and natural timber style."
          />
        </div>
        <div className="tip">
          <b>A rough plan is enough</b>
          <p>You can refine quantities and logistics before submitting your request.</p>
        </div>
      </>
    );
  else if (current === 2)
    body = (
      <>
        <div className="form-grid">
          <Field label="Event date" value="14 November 2026" />
          <Field label="Event time" value="4:00pm – 11:30pm" />
          <Field label="Preferred delivery date" value="14 November 2026" />
          <Field label="Delivery window" value="10:00am – 12:00pm" />
          <Field label="Preferred collection date" value="15 November 2026" />
          <Field label="Collection window" value="9:00am – 11:00am" />
        </div>
        <div className="availability">
          <b>✓ Your selected dates are within our service calendar</b>
          <span>Final item availability is confirmed with your quote.</span>
        </div>
      </>
    );
  else if (current === 3)
    body = (
      <>
        <div className="form-grid">
          <Field wide label="Venue name" value="Richmond Town Hall" />
          <Field
            wide
            label="Venue address"
            value="333 Bridge Road, Richmond VIC 3121"
          />
          <Field label="Venue type" value="Council hall & garden" />
          <Field label="Postcode" value="3121" />
          <Field label="Loading access from" value="9:30am" />
          <Field label="Parking available" value="Reserved loading bay" />
          <Field
            wide
            area
            label="Access notes"
            value="Use the rear loading entrance on Gleadell Street. Venue coordinator will provide key access."
          />
        </div>
      </>
    );
  else if (current === 4)
    body = (
      <>
        <h2>Select all relevant categories</h2>
        <div className="choice-grid category-grid">
          <Choice
            checked
            icon="▦"
            title="Tables & chairs"
            text="Dining, cocktail, ceremony and lounge furniture."
          />
          <Choice
            checked
            icon="✦"
            title="Lighting"
            text="Festoon, feature, ambient and practical lighting."
          />
          <Choice
            icon="⌂"
            title="Marquees & structures"
            text="Shelter, flooring, staging and weather protection."
          />
          <Choice
            icon="◫"
            title="Tableware & linen"
            text="Crockery, glassware, cutlery, linen and accessories."
          />
          <Choice
            icon="♫"
            title="Audio & visual"
            text="Speakers, microphones, screens and event power."
          />
          <Choice
            checked
            icon="◇"
            title="Décor & styling"
            text="Backdrops, signage, plinths and decorative items."
          />
        </div>
      </>
    );
  else if (current === 5)
    body = (
      <>
        <div className="filters product-filter">
          <label>
            ⌕ <input defaultValue="Wedding essentials" />
          </label>
          <button>Tables & chairs⌄</button>
          <button>Sort: Recommended⌄</button>
        </div>
        <div className="catalog-grid">
          {[
            ["Bentwood Chair", "Natural white", "$12 each", "/images/chairs-product.png"],
            ["Rustic Timber Table", "1.8 metre", "$65 each", "/images/tables-product.png"],
            ["Festoon Light Set", "20 metre · warm white", "$95 each", "/images/lighting-product.png"],
            ["Textured Arch Set", "Two warm-white panels", "$220 set", "/images/decor-product.png"],
          ].map((x, i) => (
            <article className={`catalog-card selected-${i < 3}`} key={x[0]}>
              <img className="catalog-art" src={x[3]} alt={x[0]} />
              <span>{i < 3 ? "✓ Added" : "Add item"}</span>
              <h3>{x[0]}</h3>
              <p>{x[1]}</p>
              <b>{x[2]}</b>
            </article>
          ))}
        </div>
      </>
    );
  else if (current === 6)
    body = (
      <>
        <h2>Selected products</h2>
        <p className="muted">
          Quantities are pre-filled from 80 guests. Adjust them as needed.
        </p>
        <div className="quote-products">
          <ProductLine
            name="Bentwood Chairs"
            detail="Natural white · guest seating"
            qty="80"
            price="$960.00"
          />
          <ProductLine
            name="Rustic Timber Tables"
            detail="1.8 metre · seats 8–10"
            qty="9"
            price="$1,080.00"
          />
          <ProductLine
            name="Festoon Light Sets"
            detail="20 metre · warm white"
            qty="4"
            price="$360.00"
          />
        </div>
        <div className="estimate">
          <div>
            <span>Estimated hire subtotal</span>
            <b>$2,400.00</b>
          </div>
          <p>
            Delivery, setup, GST and any custom services are calculated after the next step.
          </p>
        </div>
      </>
    );
  else if (current === 7)
    body = (
      <>
        <div className="choice-grid">
          <Choice
            checked
            icon="▱"
            title="Delivery & collection"
            text="SK Event Hire delivers and collects at the venue."
          />
          <Choice
            checked
            icon="⚒"
            title="Setup & pack-down"
            text="Our team installs and packs down selected equipment."
          />
          <Choice
            icon="♙"
            title="On-site event support"
            text="A crew member remains available during the event."
          />
          <Choice
            icon="⌂"
            title="Customer pickup"
            text="Collect and return eligible items at our warehouse."
          />
        </div>
        <div className="form-grid">
          <Field label="Preferred delivery window" value="10:00am – 12:00pm" />
          <Field label="Preferred collection window" value="9:00am – 11:00am" />
          <Field
            wide
            area
            label="Setup instructions"
            value="Please complete all furniture placement and festoon lighting installation before 2:00pm."
          />
        </div>
      </>
    );
  else if (current === 8)
    body = (
      <>
        <div className="person quote-person">
          <i>AM</i>
          <b>
            Using account details<small>Alex Morgan · Verified customer</small>
          </b>
        </div>
        <div className="form-grid">
          <Field label="First name" value="Alex" />
          <Field label="Last name" value="Morgan" />
          <Field label="Mobile number" value="0412 345 678" />
          <Field label="Email address" value="alex.morgan@example.com" />
          <Field wide label="Preferred contact method" value="Email and SMS" />
        </div>
        <Choice
          checked
          icon="✓"
          title="Send updates to these contact details"
          text="We’ll use them for quotation questions, availability notices and the final quote."
        />
      </>
    );
  else if (current === 9)
    body = (
      <>
        <div className="form-grid">
          <Field
            wide
            area
            label="Styling, access or special requirements"
            value="Please keep the palette natural timber, white and warm lighting. The venue has a strict 2:00pm setup completion time."
          />
          <label className="wide-field upload">
            <span>Plans, inspiration or venue documents</span>
            <i>⇧</i>
            <b>Drop files here or browse</b>
            <small>PDF, JPG or PNG · up to 10 MB each</small>
          </label>
        </div>
        <div className="uploaded">
          <span>▤</span>
          <div>
            <b>Richmond_Town_Hall_Floorplan.pdf</b>
            <small>1.8 MB · Ready</small>
          </div>
          <em>✓</em>
        </div>
      </>
    );
  else if (current === 10)
    body = (
      <>
        <div className="review-grid">
          <ReviewBlock
            title="Event & schedule"
            rows={[
              ["Event", "Garden wedding"],
              ["Guests", "80"],
              ["Date", "14 November 2026"],
              ["Time", "4:00pm–11:30pm"],
            ]}
          />
          <ReviewBlock
            title="Venue & logistics"
            rows={[
              ["Venue", "Richmond Town Hall"],
              ["Delivery", "14 Nov · 10am–12pm"],
              ["Collection", "15 Nov · 9am–11am"],
              ["Services", "Delivery, setup & pack-down"],
            ]}
          />
        </div>
        <h2 className="review-title">Items requested</h2>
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
        <div className="estimate">
          <div>
            <span>Estimated subtotal before delivery & GST</span>
            <b>$2,400.00</b>
          </div>
          <p>
            This is a request, not a confirmed booking. Final stock, services,
            delivery charges and pricing will be shown in your quotation.
          </p>
        </div>
        <Choice
          checked
          icon="✓"
          title="I confirm these request details are correct"
          text="I understand SK Event Hire will check availability and may contact me for clarification."
        />
      </>
    );
  else
    body = (
      <div className="quote-result">
        <div className="result-icon">✓</div>
        <div className="eyebrow">Request QTR-260724-084</div>
        <h2>Quotation request submitted</h2>
        <p>
          Our event team is checking stock, delivery access and setup
          requirements. Your item selection is not reserved until you accept the
          final quotation and pay the requested deposit.
        </p>
        <div className="result-facts">
          <Info label="Event" value="Garden wedding" />
          <Info label="Expected response" value="Within 1 business day" />
          <Info label="Status" value="Availability review" />
        </div>
        <div className="next-steps">
          <b>What happens next</b>
          <span>
            <i>1</i>Availability and logistics check
          </span>
          <span>
            <i>2</i>Detailed quotation sent to your account
          </span>
          <span>
            <i>3</i>Review, accept and request reservation
          </span>
        </div>
      </div>
    );
  return (
    <main className="flow quote-flow">
      <QuoteHero current={current} />
      <section
        className={`card flow-card ${current === 11 ? "result-card" : ""}`}
      >
        {body}
      </section>
      <QuoteActions current={current} />
    </main>
  );
}
