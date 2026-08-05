import React from "react";
import aboutData from "@/data/pages/about.json";

export function AboutStatsSection() {
  const stats = aboutData.about.stats || [];
  return (
    <section className="mini-benefits about-stats">
      {stats.map((s) => (
        <span key={s.label}>
          <b>
            {s.number}
            <small>{s.label}</small>
          </b>
        </span>
      ))}
    </section>
  );
}
