"use client";

import React from "react";
import siteData from "@/data/site.json";

export function PublicHeader({ active = "" }: { active?: string }) {
  const { site } = siteData;
  const links = site.headerNav.map((item) => [item.label, item.href]);

  return (
    <>
      <div className="announcement-bar-strip">
        <div className="announcement-inner">
          <span className="announcement-text">{site.announcement.text}</span>
          <a href={site.announcement.href} className="announcement-link">
            {site.announcement.callout}
          </a>
        </div>
      </div>
      <header className="public-header-strip">
        <div className="public-header-inner">
          <a className="public-brand" href="/">
            <span className="brand-logo-badge">SK</span>
            <div className="brand-title-wrap">
              <b>SK Event Hire</b>
              <small>Everything for your event</small>
            </div>
          </a>
          <nav>
            {links.map((x) => {
              const isActive = x[0] === active || (active === "" && x[0] === "Hire Products");
              return (
                <a
                  className={isActive ? "nav-active" : ""}
                  aria-current={isActive ? "page" : undefined}
                  href={x[1]}
                  key={x[0]}
                >
                  {x[0]}
                </a>
              );
            })}
          </nav>
          <div className="header-action-group">
            <a className="icon-action-btn search-btn" href="/search" aria-label="Search">
              ⌕
            </a>
            <a className="icon-action-btn bag-btn" href="/basket" aria-label="Basket">
              Bag <span className="bag-count">2</span>
            </a>
            <details className="mobile-menu">
              <summary aria-label="Open navigation">☰</summary>
              <div>
                {links.map((x) => (
                  <a
                    className={x[0] === active ? "nav-active" : ""}
                    href={x[1]}
                    key={x[0]}
                  >
                    {x[0]}
                  </a>
                ))}
                {site.mobileExtraNav.map((extra) => (
                  <a href={extra.href} key={extra.label}>
                    {extra.label}
                  </a>
                ))}
              </div>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}

