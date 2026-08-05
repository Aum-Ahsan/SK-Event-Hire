"use client";

import React, { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { helpTopics } from "@/lib/data";
import { Field } from "@/components/common/CommonUI";
import helpData from "@/data/pages/help.json";

export function HelpCentrePage() {
  const [query, setQuery] = useState("");
  const [sent, setSent] = useState(false);
  const results = [
    "Can I change product quantities after booking?",
    "How do I prepare for delivery?",
    "What happens if something is damaged?",
    "Can I collect and return my order?",
  ].filter((x) => x.toLowerCase().includes(query.toLowerCase()));
  const jump = (id: string) =>
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <div className="public-site help-centre">
      <PublicHeader />
      <main>
        <section className="help-hero">
          <div>
            <span>{helpData.hero.kicker}</span>
            <h1>{helpData.hero.title}</h1>
            <p>{helpData.hero.subtitle}</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                jump("search-help");
              }}
            >
              <label>
                ⌕
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search help articles, policies or bookings"
                />
              </label>
              <button>Search help</button>
            </form>
            <small>Popular: delivery · deposits · returns · cancellations</small>
          </div>
          <div className="help-illustration">
            <i>?</i>
            <b>⌕</b>
            <span>HELP</span>
          </div>
        </section>
        <section className="help-topics help-width">
          <header>
            <span>START BY TOPIC</span>
            <h2>Browse help topics</h2>
            <p>Choose a topic to find the right guidance quickly.</p>
          </header>
          <div>
            {helpTopics.map((x, i) => (
              <button type="button" onClick={() => jump(x[2])} key={x[0]}>
                <i>
                  {
                    ["▤", "◇", "▣", "▱", "↻", "$", "✎", "!", "♡"][i]
                  }
                </i>
                <span>
                  <b>{x[0]}</b>
                  <small>{x[1]}</small>
                </span>
                <em>＋</em>
              </button>
            ))}
          </div>
        </section>
        <section className="popular-help">
          <div className="help-width">
            <header>
              <span>POPULAR QUESTIONS</span>
              <h2>Frequently asked</h2>
              <p>Answers to the questions customers ask most often.</p>
            </header>
            <div>
              {[
                "What is the minimum hire period?",
                "Can I collect my order?",
                "What is the bond and when is it returned?",
                "Can I change quantities after booking?",
                "What if equipment is damaged?",
                "How do payments and refunds work?",
              ].map((q, i) => (
                <details open={i < 2} key={q}>
                  <summary>
                    {q}
                    <b>＋</b>
                  </summary>
                  <p>
                    {i === 0
                      ? "Most items have a one-day minimum hire. Your quotation shows the exact hire window and any weekend arrangements."
                      : "Availability, timing, access and applicable charges are confirmed in your quotation or booking."}
                  </p>
                  <a href={i === 0 ? "/rental-terms" : "#booking-article"}>
                    Read full answer →
                  </a>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="search-help" className="help-search help-width">
          <div>
            <span>HELP SEARCH</span>
            <h2>Search results</h2>
            <p>
              {query
                ? `Showing answers for “${query}”`
                : "Search by a word or choose a common question."}
            </p>
            <label>
              ⌕
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try: bond, delivery, cancellation"
              />
              <button>Search</button>
            </label>
            <div className="result-list">
              {results.map((x) => (
                <a
                  href={x.includes("quantities") ? "#booking-article" : "#delivery-help"}
                  key={x}
                >
                  {x}
                  <span>→</span>
                </a>
              ))}
            </div>
          </div>
          <aside>
            {results.length ? (
              <>
                <i>⌕</i>
                <h3>
                  {results.length} helpful answer{results.length > 1 ? "s" : ""}
                </h3>
                <p>Select a result or browse all topics.</p>
                <a href="#booking-article">Open first answer</a>
              </>
            ) : (
              <>
                <i>⌕</i>
                <h3>No answers found for “{query}”.</h3>
                <p>Try a shorter phrase or ask our customer support team.</p>
                <button onClick={() => setQuery("")}>Clear search</button>
                <a href="#support-form">Contact support</a>
              </>
            )}
          </aside>
        </section>
        <article id="booking-article" className="help-article">
          <div className="help-width">
            <aside>
              <b>IN THIS ARTICLE</b>
              <a href="#change-before">Before requesting a change</a>
              <a href="#change-options">Change options</a>
              <a href="#change-next">What happens next?</a>
              <a href="/rental-terms">Related policies</a>
              <a href="#support-form">Ask for help</a>
            </aside>
            <div>
              <span>BOOKING CHANGES</span>
              <h1>Can I change product quantities after booking?</h1>
              <p className="article-lead">
                Yes. Quantity changes can be requested, but they remain subject to
                stock, delivery, labour and price confirmation.
              </p>
              <blockquote>
                ✓ Your existing booking remains confirmed until an updated version is
                approved.
              </blockquote>
              <h2 id="change-before">Before requesting a change</h2>
              <p>
                Have your booking reference ready and tell us which product, current
                quantity and requested quantity you want changed.
              </p>
              <div id="change-options" className="change-cards">
                {[
                  [
                    "Open your booking",
                    "Use the customer account to find the confirmed order.",
                  ],
                  [
                    "Request the quantity update",
                    "Choose the item and enter the required quantity.",
                  ],
                  [
                    "Wait for confirmation",
                    "We recheck availability, logistics and pricing.",
                  ],
                ].map((x, i) => (
                  <article key={x[0]}>
                    <i>{i + 1}</i>
                    <b>{x[0]}</b>
                    <small>{x[1]}</small>
                  </article>
                ))}
              </div>
              <div className="article-note">
                Changes close to delivery may affect warehouse preparation, labour or
                transport charges.
              </div>
              <h2 id="change-next">What happens next?</h2>
              <p>
                We send a revised quotation or booking change for your approval.
                Nothing changes until you accept it.
              </p>
              <div className="article-helpful">
                Was this article helpful? <button>Yes</button>
                <button>No</button>
                <a href="#support-form">Need more help? Contact support →</a>
              </div>
            </div>
          </div>
        </article>
        <section id="delivery-help" className="delivery-guidance help-width">
          <header>
            <span>DELIVERY, SETUP & RETURN</span>
            <h2>Prepare, collect and return smoothly</h2>
          </header>
          <article>
            <img
              src="/images/hero-event.png"
              alt="Prepared event delivery site"
            />
            <div>
              <span>BEFORE DELIVERY</span>
              <h3>Prepare for delivery</h3>
              <ul>
                <li>Confirm venue access, loading and parking</li>
                <li>Clear the setup area and protect pathways</li>
                <li>Provide an on-site contact and phone number</li>
                <li>Keep children, guests and pets clear of the crew</li>
                <li>Confirm power, lifts, stairs and surface conditions</li>
              </ul>
              <a href="/contact">Read the delivery guide →</a>
            </div>
          </article>
          <article>
            <div>
              <span>COLLECTION & RETURN</span>
              <h3>Collect and return smoothly</h3>
              <ul>
                <li>Keep equipment dry, secure and grouped</li>
                <li>Do not dismantle items unless instructed</li>
                <li>Remove personal items and rubbish</li>
                <li>Report damage or missing pieces promptly</li>
                <li>Be ready for the confirmed collection window</li>
              </ul>
              <a href="/contact">Read the return guide →</a>
            </div>
            <img
              src="/images/warehouse-team.png"
              alt="Event equipment being collected"
            />
          </article>
        </section>
        <section className="safe-use">
          <div className="help-width">
            <span>SAFE USE & CARE</span>
            <h2>Use hired items correctly</h2>
            <p>
              Follow product instructions and use equipment only for its intended
              event purpose.
            </p>
            <div>
              {[
                ["Use as intended", "Do not climb, stand on or modify furniture."],
                [
                  "Watch the weather",
                  "Secure outdoor items and follow wind restrictions.",
                ],
                ["Age & capacity", "Observe weight, age and occupancy limits."],
                [
                  "Report urgent issues",
                  "Stop using unsafe items and contact us.",
                ],
              ].map((x) => (
                <article key={x[0]}>
                  <b>✓ {x[0]}</b>
                  <small>{x[1]}</small>
                </article>
              ))}
            </div>
            <blockquote>
              ⚠ Do not relocate marquees, heaters, staging or electrical equipment
              after professional setup.
            </blockquote>
          </div>
        </section>
        <section className="policy-links help-width">
          <span>POLICIES & IMPORTANT INFORMATION</span>
          <h2>Understand the terms that apply</h2>
          <p>Read the current terms before accepting your quotation.</p>
          <div>
            {[
              ["Rental terms", "/rental-terms"],
              ["Payment policy", "/payment-policy"],
              ["Cancellation policy", "/cancellation-policy"],
              ["Privacy policy", "/privacy"],
            ].map((x) => (
              <a href={x[1]} key={x[0]}>
                <b>{x[0]}</b>
                <span>View document →</span>
              </a>
            ))}
          </div>
        </section>
        <section id="support-form" className="support-form help-width">
          <div>
            <span>{helpData.supportForm.kicker}</span>
            <h2>{helpData.supportForm.title}</h2>
            <p>{helpData.supportForm.subtitle}</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <Field label="Full name" value="Alex Morgan" />
            <Field label="Email address" value="alex.morgan@example.com" />
            <Field label="Booking or quote ref (optional)" value="SK-261114-042" />
            <label className="wide-field">
              <span>Topic</span>
              <select defaultValue="delivery">
                <option value="delivery">Delivery or collection</option>
                <option>Quotation question</option>
                <option>Booking change</option>
                <option>Payment & invoice</option>
                <option>Other</option>
              </select>
            </label>
            <Field
              wide
              area
              label="How can we help?"
              value="Could you please confirm whether the delivery window can be narrowed to 10:30am–11:30am?"
            />
            <button type="submit">{sent ? "✓ Message sent" : "Send message"}</button>
            {sent && <small>Thanks—we’ll reply by email or SMS.</small>}
          </form>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
