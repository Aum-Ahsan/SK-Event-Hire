"use client";

import React from "react";
import { curatedPackages } from "@/lib/data";

export function PackagesGridSection() {
  return (
    <section id="packages" className="package-cards-wrap">
      <div className="editorial-section">
        <div className="split-heading">
          <div>
            <span className="section-kicker">POPULAR EVENT STARTERS</span>
            <h2>A simpler way to hire</h2>
            <p>Start with a clear package, then customise products, colours and service.</p>
          </div>
          <a href="#compare-packages">View package guide →</a>
        </div>
        <div className="curated-package-grid">
          {curatedPackages.map((x, i) => (
            <article key={x[0]}>
              <div className="package-image">
                <img src={x[3]} alt={x[0]} />
                <span>
                  {["MOST POPULAR", "BEST FOR DINING", "WEATHER READY", "COMPLETE AV"][i]}
                </span>
                <i>♡</i>
              </div>
              <div>
                <small>EVENT HIRE PACKAGE</small>
                <h3>{x[0]}</h3>
                <p>{x[1]}</p>
                <ul>
                  <li>
                    {[
                      "40 white folding chairs",
                      "6 trestle tables",
                      "80 seats and tables",
                      "100 conference chairs",
                    ][i]}
                  </li>
                  <li>
                    {[
                      "White table linen",
                      "Cutlery and glassware",
                      "Clearspan marquee",
                      "Stage and lectern",
                    ][i]}
                  </li>
                  <li>
                    {[
                      "Warm festoon lighting",
                      "Table décor starter",
                      "Heating and lighting",
                      "Presentation lighting",
                    ][i]}
                  </li>
                </ul>
                <b>
                  {x[2]} <em>starting price</em>
                </b>
                <a
                  href={`/package-${
                    [
                      "backyard",
                      "celebration-dinner",
                      "outdoor-winter",
                      "corporate-presentation",
                    ][i]
                  }`}
                >
                  View & customise
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="package-note">
          <span>Packages are flexible.</span> Swap colours, change quantities, add accessories or request a complete custom plan.
          <a href="/contact">Ask about a package</a>
        </div>
      </div>
    </section>
  );
}
