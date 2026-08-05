"use client";

import React, { useState } from "react";
import homeData from "@/data/pages/home.json";

export function HomeFaqSection() {
  const [faqOpen, setFaqOpen] = useState(0);

  return (
    <section className="home-section faq">
      <div className="home-heading">
        <div>
          <div className="eyebrow">{homeData.faq.kicker}</div>
          <h2>{homeData.faq.title}</h2>
        </div>
        <a href={homeData.faq.linkHref}>{homeData.faq.linkText}</a>
      </div>
      <div>
        {homeData.faq.items.map((item, i) => (
          <div className={`faq-item ${faqOpen === i ? "open" : ""}`} key={item.question}>
            <button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}>
              {item.question}
              <span>{faqOpen === i ? "−" : "＋"}</span>
            </button>
            {faqOpen === i && <p>{item.answer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
