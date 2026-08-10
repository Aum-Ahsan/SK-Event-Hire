import React from "react";

export function AboutStatsSection() {
  const stats = [
    { number: "1,200+", label: "Successful Events" },
    { number: "100%", label: "Melbourne Covered" },
    { number: "15+", label: "Years Experience" },
    { number: "4.9 ★", label: "Customer Rating" },
  ];
  return (
    <section className="mini-benefits about-stats">
      {stats.map((s: { number: string; label: string }) => (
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
