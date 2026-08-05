import React from "react";
import contactData from "@/data/pages/contact.json";

export function ContactHeroSection() {
  return (
    <section className="contact-main-hero">
      <div>
        <span>{contactData.hero.kicker}</span>
        <h1>{contactData.hero.title}</h1>
        <p>{contactData.hero.subtitle}</p>
        <a href="#contact-form">Send an enquiry →</a>
        <a href="tel:0390000000">Check your area</a>
        <small>✓ Friendly Melbourne event hire support</small>
      </div>
      <img
        className="header-image-standard"
        src="/images/tableware-product.png"
        alt="Event planner speaking with a customer"
      />
    </section>
  );
}
