import React from "react";
import galleryData from "@/data/pages/gallery.json";

export function GalleryHeroSection() {
  return (
    <section className="gallery-restored-hero">
      <div>
        <span>{galleryData.hero.kicker}</span>
        <h1>{galleryData.hero.title}</h1>
        <p>{galleryData.hero.subtitle}</p>

        <a href="#gallery-browser">Explore the gallery ↓</a>
      </div>
      <img
        className="header-image-standard"
        src="/images/hero-event.png"
        alt="Warm outdoor wedding reception prepared by SK Event Hire"
      />
    </section>
  );
}
