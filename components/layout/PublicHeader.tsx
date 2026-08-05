"use client";

import React from "react";
import siteData from "@/data/site.json";
import { CONFIG } from "@/config/config";

export function PublicHeader({ active = "" }: { active?: string }) {
  const { site } = siteData;
  const links = site.headerNav.map((item) => [item.label, item.href]);

  return (
    <>
      <div className="announcement">
        {site.announcement.text}{" "}
        <a href={site.announcement.href} className="announcement-link">
          {site.announcement.callout}
        </a>
      </div>
      <header className="public-header">
        <a className="public-brand" href="/">
          <span>SK</span>
          <b>
            EVENT HIRE<small>{site.motto}</small>
          </b>
        </a>
        <nav>
          {links.map((x) => (
            <a
              className={x[0] === active ? "nav-active" : ""}
              aria-current={x[0] === active ? "page" : undefined}
              href={x[1]}
              key={x[0]}
            >
              {x[0]}
            </a>
          ))}
        </nav>
        <div>
          <a className="icon-link" href="/search" aria-label="Search">
            ⌕
          </a>
          <a className="icon-link" href="/basket" aria-label="Basket">
            Bag <sup>3</sup>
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
      </header>
    </>
  );
}
