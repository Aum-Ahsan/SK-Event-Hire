import React from "react";

export function ContactLocationSection() {
  return (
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
  );
}
