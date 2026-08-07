import type { Config } from "tailwindcss";
import { CONFIG } from "./config/config";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: CONFIG.colors.primary,
        secondary: CONFIG.colors.secondary,
        accent: CONFIG.colors.accent,
        navy: CONFIG.colors.navy,
        navy2: CONFIG.colors.navy2,
        coral: CONFIG.colors.coral,
        coral2: CONFIG.colors.coral2,
        cream: CONFIG.colors.cream,
        bg: CONFIG.colors.bg,
        line: CONFIG.colors.line,
        green: CONFIG.colors.green,
        greenbg: CONFIG.colors.greenbg,
        amber: CONFIG.colors.amber,
        amberbg: CONFIG.colors.amberbg,
        bluebg: CONFIG.colors.bluebg,
        warm: CONFIG.colors.warm,
        dark: CONFIG.colors.dark,
        muted: CONFIG.colors.text.muted,
      },
      fontFamily: {
        primary: [CONFIG.typography.fontFamily.primary],
        secondary: [CONFIG.typography.fontFamily.secondary],
      },
      fontSize: CONFIG.fontSizes,
      fontWeight: {
        normal: String(CONFIG.fontWeights.normal),
        medium: String(CONFIG.fontWeights.medium),
        semibold: String(CONFIG.fontWeights.semibold),
        bold: String(CONFIG.fontWeights.bold),
        extrabold: String(CONFIG.fontWeights.extrabold),
        black: String(CONFIG.fontWeights.black),
      },
      lineHeight: {
        tight: String(CONFIG.lineHeights.tight),
        snug: String(CONFIG.lineHeights.snug),
        normal: String(CONFIG.lineHeights.normal),
        relaxed: String(CONFIG.lineHeights.relaxed),
        loose: String(CONFIG.lineHeights.loose),
      },
      letterSpacing: CONFIG.letterSpacing,
      screens: CONFIG.breakpoints,
      spacing: CONFIG.spacing,
      borderRadius: CONFIG.radius,
      boxShadow: CONFIG.shadows,
      zIndex: CONFIG.zIndex,
      height: {
        "header-mobile": CONFIG.headerImageSize.mobile,
        "header-sm": CONFIG.headerImageSize.sm,
        "header-tablet": CONFIG.headerImageSize.tablet,
        "header-laptop": CONFIG.headerImageSize.laptop,
        "header-desktop": CONFIG.headerImageSize.desktop,
        "hero-mobile": CONFIG.heroSection.imageHeight.mobile,
        "hero-laptop": CONFIG.heroSection.imageHeight.laptop,
      },
    },
  },
};

export default config;
