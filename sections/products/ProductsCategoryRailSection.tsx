"use client";

import React, { useRef } from "react";
import { categories } from "@/lib/data";

export function ProductsCategoryRailSection({
  category,
  setCategory,
}: {
  category: string;
  setCategory: (cat: string) => void;
}) {
  const categoryRail = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, start: 0, left: 0 });

  return (
    <section className="category-rail">
      <div className="eyebrow">Browse your way</div>
      <div className="rail-head">
        <h2>Browse by subcategory</h2>
        <div className="rail-actions">
          <span>Click and drag to browse</span>
          <button
            aria-label="Previous categories"
            onClick={() =>
              categoryRail.current?.scrollBy({ left: -460, behavior: "smooth" })
            }
          >
            ←
          </button>
          <button
            aria-label="Next categories"
            onClick={() =>
              categoryRail.current?.scrollBy({ left: 460, behavior: "smooth" })
            }
          >
            →
          </button>
          <button onClick={() => setCategory("All")}>
            View all categories
          </button>
        </div>
      </div>
      <div
        ref={categoryRail}
        className="category-drag-rail"
        onPointerDown={(e) => {
          drag.current = {
            active: true,
            start: e.clientX,
            left: categoryRail.current?.scrollLeft || 0,
          };
          categoryRail.current?.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current.active && categoryRail.current)
            categoryRail.current.scrollLeft =
              drag.current.left - (e.clientX - drag.current.start);
        }}
        onPointerUp={(e) => {
          drag.current.active = false;
          categoryRail.current?.releasePointerCapture(e.pointerId);
        }}
      >
        {categories.map((c) => (
          <button
            key={c[0]}
            className={category === c[0] ? "active" : ""}
            onClick={() => setCategory(c[0])}
          >
            <b>{c[0]}</b>
            <small>{c[1]}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
