"use client";

import { useEffect, useRef } from "react";

function getDeviceBucket(width: number): "mobile" | "tablet" | "desktop" {
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

export function ResponsiveRefresh() {
  const currentBucket = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Initialize current breakpoint bucket
    currentBucket.current = getDeviceBucket(window.innerWidth);

    let resizeTimer: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const newBucket = getDeviceBucket(window.innerWidth);
        if (currentBucket.current && newBucket !== currentBucket.current) {
          currentBucket.current = newBucket;
          window.location.reload();
        }
      }, 250);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  return null;
}
