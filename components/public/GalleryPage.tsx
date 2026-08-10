"use client";

import React, { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/common/Seo";
import { CONFIG } from "@/config/config";
import galleryData from "@/data/pages/gallery.json";
import { GalleryHeroSection } from "@/sections/gallery/GalleryHeroSection";
import { GalleryGridSection } from "@/sections/gallery/GalleryGridSection";
import { GalleryStoryPage } from "./GalleryStoryPage";

export { GalleryStoryPage };

export function GalleryCaseStudiesPage({ story = false }: { story?: boolean }) {
  const [selectedCollection, setSelectedCollection] = useState<string>("All");

  if (story) return <GalleryStoryPage />;

  return (
    <div
      className="public-site editorial-page min-h-screen flex flex-col"
      style={{
        fontFamily: CONFIG.typography.fontFamily.secondary,
        backgroundColor: "#f8fafc",
        color: CONFIG.colors.text.primary,
      }}
    >
      <Seo
        title={galleryData.meta?.title}
        description={galleryData.meta?.description}
        keywords={galleryData.meta?.keywords}
      />
      <PublicHeader active="Gallery" />
      <main className="flex-1">
        <GalleryHeroSection onSelectCollection={(tag) => setSelectedCollection(tag)} />
        <GalleryGridSection selectedCollectionTag={selectedCollection} />
      </main>
      <PublicFooter />
    </div>
  );
}

export { GalleryCaseStudiesPage as GalleryPage };
