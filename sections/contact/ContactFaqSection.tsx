import React from "react";
import contactData from "@/data/pages/contact.json";

export function ContactFaqSection() {
  return (
    <section className="contact-faq">
      <header>
        <span>{contactData.faqs.kicker}</span>
        <h2>{contactData.faqs.title}</h2>
      </header>
      <div>
        {contactData.faqs.items.map((item, i) => (
          <details key={item.question} open={i === 0}>
            <summary>
              {item.question}
              <span>＋</span>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
