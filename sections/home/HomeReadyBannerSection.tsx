import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeReadyBannerSection() {
  const banner = (homeData as any).readyBanner;

  if (!banner) return null;

  return (
    <section className="ready-banner-section">
      <div className="ready-banner-content">
        <span className="ready-banner-kicker">{banner.kicker}</span>
        <h2>{banner.title}</h2>
        <p>{banner.subtitle}</p>
        <div className="ready-banner-buttons">
          {banner.buttons.map((btn: any) => (
            <a
              key={btn.text}
              href={btn.href}
              className={`ready-btn ${btn.variant === "dark" ? "btn-dark" : "btn-white"}`}
            >
              {btn.text}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
