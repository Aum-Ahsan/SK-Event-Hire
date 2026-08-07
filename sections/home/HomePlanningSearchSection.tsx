import React from "react";
import homeData from "@/data/pages/home.json";

export function HomePlanningSearchSection() {
  return (
    <>
      <section className="planning-search">
        <div className="search-title">
          <b>{homeData.search.title}</b>
          <a href={homeData.search.ctaHref}>{homeData.search.ctaText}</a>
        </div>
        <div className="search-fields home-availability-fields">
          <label>
            <span>EVENT DATE</span>
            <input type="date" placeholder="Choose date" defaultValue={homeData.search.defaultEventDate} />
          </label>
          <label>
            <span>RETURN DATE</span>
            <input type="date" placeholder="Choose date" defaultValue={homeData.search.defaultReturnDate} />
          </label>
          <label>
            <span>DELIVERY POSTCODE</span>
            <input type="text" placeholder="Enter Melbourne postcode" defaultValue={homeData.search.defaultLocation} />
          </label>
          <label>
            <span>GUESTS</span>
            <input type="number" min="1" placeholder="How many?" defaultValue={homeData.search.defaultGuestCount} />
          </label>
          <a className="search-submit-btn" href={homeData.search.buttonHref}>
            {homeData.search.buttonText}
          </a>
        </div>
        <div className="search-note">
          {homeData.search.note}
        </div>
      </section>

      {homeData.search.substrip ? (
        <div className="search-substrip-text">
          {homeData.search.substrip}
        </div>
      ) : null}
    </>
  );
}
