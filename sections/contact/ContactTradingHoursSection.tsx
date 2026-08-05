import React from "react";
import contactData from "@/data/pages/contact.json";

export function ContactTradingHoursSection() {
  return (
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
  );
}
