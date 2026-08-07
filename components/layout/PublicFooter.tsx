"use client";

import React from "react";
import siteData from "@/data/site.json";

export function PublicFooter() {
  const { footer } = siteData.site;

  return (
    <footer className="public-footer">
      <div className="footer-inner">
        <div className="footer-top-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <a className="public-brand inverse" href="/">
              <span className="brand-logo-badge">SK</span>
              <div className="brand-title-wrap">
                <b>SK Event Hire</b>
                <small>Everything for your event</small>
              </div>
            </a>
            <p className="footer-brand-desc">{footer.brandDescription || "Friendly event hire across Melbourne."}</p>
          </div>

          {/* 4 Link Columns: Hire products, Planning, Customer help, Company */}
          {footer.columns.map((col) => (
            <div className="footer-links-col" key={col.title}>
              <b className="footer-col-title">{col.title}</b>
              {col.links.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <span>{footer.copyright}</span>
          <span>{footer.locationTag}</span>
        </div>

        {/* 
        Legacy social & payment section commented out per request:
        <div className="footer-legacy-connect" style={{ display: "none" }}>
          <section>
            <b>Follow Us</b>
            <nav aria-label="Social media">
              <a href="#instagram">◎</a>
              <a href="#facebook">f</a>
            </nav>
          </section>
        </div> 
        */}
      </div>
    </footer>
  );
}

