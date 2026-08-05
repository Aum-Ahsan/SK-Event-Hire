"use client";

import React, { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { eventTypes } from "@/lib/data";
import contactData from "@/data/pages/contact.json";

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [budget, setBudget] = useState("$3,000–$5,000");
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
    <div className="public-site contact-editorial">
      <PublicHeader active="Contact" />
      <main>
        <section className="contact-main-hero">
          <div>
            <span>{contactData.hero.kicker}</span>
            <h1>{contactData.hero.title}</h1>
            <p>{contactData.hero.subtitle}</p>
            <a href="#contact-form">Send an enquiry →</a>
            <a href="tel:0390000000">Check your area</a>
            <small>✓ Friendly Melbourne event hire support</small>
          </div>
          <img
            src="/images/tableware-product.png"
            alt="Event planner speaking with a customer"
          />
        </section>
        <section className="contact-options editorial-section">
          <span>{contactData.contactOptions.kicker}</span>
          <h2>{contactData.contactOptions.title}</h2>
          <div>
            {contactData.contactOptions.items.map((x, i) => (
              <article key={x[0]}>
                <i>{["⌕", "✉", "⌖", "◇"][i]}</i>
                <span>{x[0]}</span>
                <h3>{x[1]}</h3>
                <p>{x[2]}</p>
                <a href={x[3]}>Start here →</a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact-form" className="enquiry-wrap">
          <div className="editorial-section">
            <header>
              <span>EVENT ENQUIRY</span>
              <h2>Tell us what you know</h2>
              <p>
                Required fields are marked with *. We validate your contact, event,
                address and service details before submission.
              </p>
            </header>
            <div className="enquiry-layout">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const data = new FormData(form);
                  const start = String(data.get("startTime") || "");
                  const finish = String(data.get("finishTime") || "");
                  const finishInput = form.elements.namedItem(
                    "finishTime"
                  ) as HTMLInputElement | null;
                  finishInput?.setCustomValidity(
                    start && finish && finish <= start
                      ? "Finish time must be later than start time."
                      : ""
                  );
                  if (!form.reportValidity()) return;
                  setSent(true);
                }}
              >
                <section>
                  <h3>
                    <i>1</i>Your contact details
                  </h3>
                  <div className="form-grid contact-fields">
                    <label>
                      First name *
                      <input
                        name="firstName"
                        required
                        autoComplete="given-name"
                        minLength={2}
                        maxLength={60}
                        placeholder="First name"
                      />
                    </label>
                    <label>
                      Last name *
                      <input
                        name="lastName"
                        required
                        autoComplete="family-name"
                        minLength={2}
                        maxLength={60}
                        placeholder="Last name"
                      />
                    </label>
                    <label>
                      Email address *
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="name@example.com"
                      />
                    </label>
                    <label>
                      Mobile number *
                      <input
                        name="mobile"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="numeric"
                        pattern="(?:\\+?61|0)4[0-9]{8}"
                        maxLength={12}
                        placeholder="0412345678"
                        onInput={(e) => {
                          e.currentTarget.value = e.currentTarget.value.replace(
                            /[^0-9+]/g,
                            ""
                          );
                        }}
                      />
                      <small>Australian mobile only, for example 0412345678.</small>
                    </label>
                    <label>
                      Preferred contact *
                      <select name="preferredContact" required defaultValue="">
                        <option value="" disabled>
                          Select contact method
                        </option>
                        <option>Email</option>
                        <option>Mobile call</option>
                        <option>SMS</option>
                        <option>Email and mobile</option>
                      </select>
                    </label>
                    <label>
                      Best contact time *
                      <select name="bestContactTime" required defaultValue="">
                        <option value="" disabled>
                          Select best time
                        </option>
                        <option>Weekday morning (9am–12pm)</option>
                        <option>Weekday afternoon (12pm–5pm)</option>
                        <option>Weekday evening (5pm–7pm)</option>
                        <option>Saturday morning</option>
                        <option>Any business hours</option>
                      </select>
                    </label>
                  </div>
                </section>
                <section>
                  <h3>
                    <i>2</i>About your event
                  </h3>
                  <div className="form-grid contact-fields">
                    <label>
                      Event type *
                      <select name="eventType" required defaultValue="">
                        <option value="" disabled>
                          Select event type
                        </option>
                        {eventTypes.map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Event date *
                      <input
                        name="eventDate"
                        type="date"
                        required
                        min="2026-08-03"
                      />
                    </label>
                    <label>
                      Start time *
                      <input
                        name="startTime"
                        type="time"
                        required
                        step="900"
                        onChange={(e) => {
                          const finish = e.currentTarget.form?.elements.namedItem(
                            "finishTime"
                          ) as HTMLInputElement | null;
                          finish?.setCustomValidity("");
                        }}
                      />
                    </label>
                    <label>
                      Finish time *
                      <input
                        name="finishTime"
                        type="time"
                        required
                        step="900"
                        onChange={(e) => e.currentTarget.setCustomValidity("")}
                      />
                    </label>
                    <label>
                      Estimated guest count *
                      <input
                        name="guestCount"
                        type="number"
                        required
                        inputMode="numeric"
                        min={1}
                        max={2200}
                        step={1}
                        placeholder="e.g. 80"
                      />
                    </label>
                    <label>
                      Venue name
                      <input
                        name="venueName"
                        maxLength={120}
                        placeholder="Venue or property name"
                      />
                    </label>
                    <label className="wide-field">
                      Address line 1 *
                      <input
                        name="address1"
                        required
                        autoComplete="address-line1"
                        minLength={3}
                        maxLength={120}
                        placeholder="Street number and street name"
                      />
                    </label>
                    <label className="wide-field">
                      Address line 2
                      <input
                        name="address2"
                        autoComplete="address-line2"
                        maxLength={120}
                        placeholder="Unit, level, building (optional)"
                      />
                    </label>
                    <label>
                      Suburb *
                      <input
                        name="suburb"
                        required
                        autoComplete="address-level2"
                        minLength={2}
                        maxLength={60}
                        placeholder="Suburb"
                      />
                    </label>
                    <label>
                      Postcode *
                      <input
                        name="eventPostcode"
                        required
                        autoComplete="postal-code"
                        inputMode="numeric"
                        pattern="[0-9]{4}"
                        maxLength={4}
                        placeholder="3000"
                        onInput={(e) => {
                          e.currentTarget.value = e.currentTarget.value
                            .replace(/\D/g, "")
                            .slice(0, 4);
                        }}
                      />
                    </label>
                    <label>
                      State *
                      <select name="state" required defaultValue="VIC">
                        <option>ACT</option>
                        <option>NSW</option>
                        <option>NT</option>
                        <option>QLD</option>
                        <option>SA</option>
                        <option>TAS</option>
                        <option>VIC</option>
                        <option>WA</option>
                      </select>
                    </label>
                    <label>
                      Indoor / outdoor *
                      <select name="setting" required defaultValue="">
                        <option value="" disabled>
                          Select setting
                        </option>
                        <option>Indoor</option>
                        <option>Outdoor</option>
                        <option>Indoor and outdoor</option>
                        <option>Not confirmed</option>
                      </select>
                    </label>
                    <label>
                      Estimated budget *
                      <select
                        name="budget"
                        required
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                      >
                        <option>Under $1,000</option>
                        <option>$1,000–$3,000</option>
                        <option>$3,000–$5,000</option>
                        <option>$5,000–$10,000</option>
                        <option>$10,000–$20,000</option>
                        <option>$20,000+</option>
                        <option value="custom">Custom amount</option>
                      </select>
                    </label>
                    {budget === "custom" && (
                      <label>
                        Custom budget amount *
                        <input
                          name="customBudget"
                          type="number"
                          required
                          min={1}
                          step={50}
                          inputMode="decimal"
                          placeholder="Amount in AUD"
                        />
                      </label>
                    )}
                  </div>
                </section>
                <section>
                  <h3>
                    <i>3</i>Equipment and support
                  </h3>
                  <div className="contact-checks">
                    {[
                      "Chairs",
                      "Tables",
                      "Tableware",
                      "Marquee",
                      "Lighting",
                      "Linen",
                      "Delivery & setup",
                      "Event planning advice",
                    ].map((x, i) => (
                      <label key={x}>
                        <input
                          name="equipment"
                          value={x}
                          type="checkbox"
                          defaultChecked={i < 4}
                        />
                        {x}
                      </label>
                    ))}
                  </div>
                  <label className="contact-textarea">
                    What are you looking to achieve?
                    <textarea
                      name="eventGoal"
                      maxLength={1000}
                      placeholder="Describe the style, experience or practical outcome you want."
                    />
                  </label>
                  <div className="form-grid contact-fields">
                    <label>
                      Preferred service *
                      <select name="preferredService" required defaultValue="">
                        <option value="" disabled>
                          Select service
                        </option>
                        <option>Delivery only</option>
                        <option>Delivery and setup</option>
                        <option>Delivery, setup and collection</option>
                        <option>Customer collection and return</option>
                        <option>Not sure—please advise</option>
                      </select>
                    </label>
                    <label>
                      Planning support *
                      <select name="planningSupport" required defaultValue="">
                        <option value="" disabled>
                          Select support
                        </option>
                        <option>Product advice only</option>
                        <option>Quantity and layout advice</option>
                        <option>Styling direction</option>
                        <option>Venue and logistics planning</option>
                        <option>Full event planning</option>
                        <option>No planning support</option>
                      </select>
                    </label>
                    <label>
                      Setup surface *
                      <select name="setupSurface" required defaultValue="">
                        <option value="" disabled>
                          Select setup surface
                        </option>
                        <option>Indoor hard floor</option>
                        <option>Concrete or paving</option>
                        <option>Garden lawn</option>
                        <option>Gravel</option>
                        <option>Sand</option>
                        <option>Mixed surfaces</option>
                        <option>Not confirmed</option>
                      </select>
                    </label>
                    <label>
                      Vehicle access *
                      <select name="vehicleAccess" required defaultValue="">
                        <option value="" disabled>
                          Select vehicle access
                        </option>
                        <option>Direct loading access</option>
                        <option>Rear loading available</option>
                        <option>Street loading only</option>
                        <option>Restricted height or width</option>
                        <option>Long carry required</option>
                        <option>No vehicle access</option>
                        <option>Not confirmed</option>
                      </select>
                    </label>
                  </div>
                  <label className="contact-textarea">
                    Anything else we should know?
                    <textarea
                      name="notes"
                      maxLength={1500}
                      placeholder="Add access restrictions, wet-weather plans or special timing requirements."
                    />
                  </label>
                </section>
                <section>
                  <h3>
                    <i>4</i>Attachments and consent
                  </h3>
                  <label className="contact-upload">
                    Drop files here or choose files
                    <input type="file" multiple accept="image/*,.pdf" />
                  </label>
                  <label className="consent">
                    <input name="consent" type="checkbox" required /> I agree to be
                    contacted about this enquiry and accept the privacy policy. *
                  </label>
                  <footer>
                    <a href="/products">Save and finish later</a>
                    <button type="submit">Send event enquiry →</button>
                  </footer>
                </section>
              </form>
              <aside>
                <span>YOUR ENQUIRY SUMMARY</span>
                <h3>Wedding · 14 November 2026</h3>
                <p>
                  80 guests · Richmond
                  <br />
                  Outdoor reception
                </p>
                <b>Selected support</b>
                <small>
                  Furniture, marquee, lighting
                  <br />
                  Delivery and setup
                </small>
                <a href="/products">＋ Add products to enquiry</a>
              </aside>
            </div>
          </div>
        </section>
        <section id="delivery-area" className="delivery-check editorial-section">
          <div>
            <span>DELIVERY COVERAGE</span>
            <h2>Do we deliver to your event?</h2>
            <p>
              Enter your suburb or postcode. Final transport pricing depends on
              access, crew and timing.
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
                We may deliver to Mornington 3931. Event-specific quotation
                required.
              </small>
            </article>
            <article>
              <b>Outside our regular delivery area</b>
              <small>Contact us to discuss regional Victoria logistics.</small>
            </article>
          </div>
        </section>
        <section id="location" className="collection-band">
          <div className="collection-map real-map">
            <iframe
              title="Keilor Park collection location"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=144.78%2C-37.76%2C144.91%2C-37.67&amp;layer=mapnik&amp;marker=-37.724%2C144.849"
            />
            <i>SK</i>
            <span>Keilor Park</span>
            <span>Melbourne CBD</span>
            <span>Airport</span>
          </div>
          <div>
            <span>VISIT US IN MELBOURNE</span>
            <h2>Find us and plan your collection</h2>
            <article>
              <b>SK Event Hire collection point</b>
              <small>Keilor Park VIC 3042 · Appointment required</small>
            </article>
            <div>
              {[
                ["1", "Confirm collection"],
                ["2", "Parking and arrival"],
                ["3", "Loading and vehicle suitability"],
                ["4", "After-hours support"],
              ].map((x) => (
                <b key={x[0]}>
                  <i>{x[0]}</i>
                  {x[1]}
                </b>
              ))}
            </div>
            <a href="/request-quote">Book a collection →</a>
          </div>
        </section>
        <section className="hours editorial-section">
          <div>
            <span>{contactData.tradingHours.kicker}</span>
            <h2>{contactData.tradingHours.title}</h2>
            <p>{contactData.tradingHours.subtitle}</p>
          </div>
          <dl>
            {contactData.tradingHours.schedule.map((x) => (
              <div key={x[0]}>
                <dt>{x[0]}</dt>
                <dd>{x[1]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="contact-faq">
          <header>
            <span>{contactData.faqs.kicker}</span>
            <h2>{contactData.faqs.title}</h2>
          </header>
          <div>
            {contactData.faqs.items.map((item, i) => (
              <details key={item.question} open={i === 0}>
                <summary>
                  {item.question}
                  <span>＋</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
        {sent && (
          <section className="enquiry-success">
            <i>✓</i>
            <div>
              <span>ENQUIRY RECEIVED</span>
              <h2>Thanks—your event enquiry is on its way.</h2>
              <p>We’ll review the event details and reply within one business day.</p>
              <b>ENQ-2608-00133</b>
              <div>
                <small>
                  EVENT DATE
                  <br />
                  <b>14 Nov 2026</b>
                </small>
                <small>
                  CONTACT METHOD
                  <br />
                  <b>Email</b>
                </small>
                <small>
                  NEXT RESPONSE
                  <br />
                  <b>Within one business day</b>
                </small>
              </div>
              <button onClick={() => setSent(false)}>Send another enquiry</button>
              <a href="/">Return home</a>
            </div>
          </section>
        )}
        <section className="contact-bottom">
          <div>
            <span>{contactData.bottomCta.kicker}</span>
            <h2>{contactData.bottomCta.title}</h2>
            <p>{contactData.bottomCta.subtitle}</p>
          </div>
          <a href="mailto:hello@skeventhire.com.au">{contactData.bottomCta.cta1}</a>
          <a href="tel:0390000000">{contactData.bottomCta.cta2}</a>
        </section>

      </main>
      <PublicFooter />
    </div>
  );
}
