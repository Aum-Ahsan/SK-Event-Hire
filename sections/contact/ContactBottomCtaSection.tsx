import React from "react";
import contactData from "@/data/pages/contact.json";

export function ContactBottomCtaSection() {
  return (
    <section className="contact-bottom">
      <div>
        <span>{contactData.bottomCta.kicker}</span>
        <h2>{contactData.bottomCta.title}</h2>
        <p>{contactData.bottomCta.subtitle}</p>
      </div>
      <a href="mailto:hello@skeventhire.com.au">{contactData.bottomCta.cta1}</a>
      <a href="tel:0390000000">{contactData.bottomCta.cta2}</a>
    </section>
  );
}
