"use client";

import React from "react";
import siteData from "@/data/site.json";
import { CONFIG } from "@/config/config";

export function PublicFooter() {
  const { footer, tagline } = siteData.site;

  return (
    <footer className="public-footer">
      <div className="footer-inner">
        <div className="footer-about">
          <b className="footer-column-title">{footer.aboutTitle}</b>
          <a className="public-brand inverse" href="/">
            <span>SK</span>
            <b>
              EVENT HIRE<small>{tagline}</small>
            </b>
          </a>
          <p>{footer.aboutDescription}</p>
          <small>{footer.disclaimer}</small>
        </div>

        {footer.columns.map((col) => (
          <div className="footer-links" key={col.title}>
            <b>{col.title}</b>
            {col.links.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </div>
        ))}

        <div className="footer-connect">
          <section>
            <b>{footer.socialTitle}</b>
            <nav aria-label="Social media">
              {footer.socialLinks.map((social) => (
                <a href={social.href} aria-label={social.name} key={social.name}>
                  {social.icon}
                </a>
              ))}
            </nav>
          </section>
          <section>
            <b>{footer.paymentTitle}</b>
            <div className="payment-marks" aria-label="Accepted payment methods">
              {footer.paymentMethods.map((method) => (
                <span key={method}>{method}</span>
              ))}
            </div>
            <small>{footer.paymentNote}</small>
          </section>
        </div>

        <div className="footer-bottom">
          <span>{footer.copyright}</span>
          <span>{footer.locationTag}</span>
        </div>
      </div>
    </footer>
  );
}
