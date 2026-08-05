import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeMiniBenefitsSection() {
  return (
    <section className="mini-benefits">
      {homeData.miniBenefits.map((b) => (
        <span key={b.title}>
          <i>{b.icon}</i>
          <b>
            {b.title}
            <small>{b.subtitle}</small>
          </b>
        </span>
      ))}
    </section>
  );
}
