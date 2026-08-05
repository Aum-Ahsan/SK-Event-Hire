export const CONFIG = {
  // Brand colors
  colors: {
    primary: "#0d3156",
    secondary: "#dc6048",
    accent: "#efb44e",
    navy: "#0d3156",
    navy2: "#082846",
    coral: "#dc6048",
    coral2: "#f06a50",
    cream: "#f6f3eb",
    bg: "#f4f7f9",
    line: "#d8e0e7",
    green: "#15765f",
    greenbg: "#e7f5ef",
    amber: "#a86500",
    amberbg: "#fff1d6",
    bluebg: "#e8f1f8",
    text: {
      primary: "#082b50",
      secondary: "#536577",
      muted: "#64778d",
    },
    background: {
      primary: "#f4f7f9",
      secondary: "#ffffff",
      warm: "#f4ede2",
      dark: "#091f36",
    },
  },

  // Responsive Breakpoints
  breakpoints: {
    xs: "390px",      // Small phones
    sm: "640px",      // Large phones
    tablet: "768px",  // Tablets
    laptop: "1024px", // Laptops
    desktop: "1280px",// Desktops
    wide: "1728px",   // Wide screens
  },

  // Heading Scale (per device)
  headings: {
    h1: {
      mobile: "36px",
      tablet: "48px",
      desktop: "60px",
      fontWeight: 700,
    },
    h2: {
      mobile: "30px",
      tablet: "38px",
      desktop: "40px",
      fontWeight: 700,
    },
    h3: {
      mobile: "18px",
      tablet: "22px",
      fontWeight: 700,
    },
    h4: {
      mobile: "16px",
      tablet: "18px",
      fontWeight: 700,
    },
  },

  // Typography & Body Text Scale
  typography: {
    fontFamily: {
      primary: "Urbanist, sans-serif",
      secondary: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    sectionDescription: {
      fontSize: "15px",
      fontWeight: 500,
    },
    cardDescription: {
      fontSize: "15px",
      fontWeight: 500,
    },
    smallCardText: {
      fontSize: "13px",
      fontWeight: 500,
    },
    buttonText: {
      fontSize: "14px",
      fontWeight: 700,
    },
    tabText: {
      fontSize: "15px",
      fontWeight: 600,
    },
    eyebrowText: {
      fontSize: "15px",
      fontWeight: 700,
      textTransform: "uppercase",
    },
  },

  // Eyebrow Standards
  eyebrow: {
    fontSize: "15px",
    fontWeight: 700,
    textTransform: "uppercase",
    iconSize: "24px",
    gap: "8px",
  },

  // Header Image Sizes
  headerImageSize: {
    mobile: "192px",
    sm: "238px",
    tablet: "276px",
    laptop: "432px",
    desktop: "540px",
  },

  // Hero Section Layout
  heroSection: {
    imageHeight: {
      mobile: "400px",
      laptop: "550px",
    },
  },

  // Container Padding (site-container / section-padding)
  containerPadding: {
    internal: {
      mobile: "16px",
      tablet: "20px",
      laptop: "24px",
    },
    vertical: {
      mobile: "16px",
      tablet: "20px",
      laptop: "24px",
    },
  },

  // Card Standards
  cardStandards: {
    borderRadius: "16px",
    padding: {
      mobile: "16px",
      tablet: "20px",
      laptop: "24px",
    },
    gridGap: {
      mobile: "8px",
      tablet: "16px",
    },
  },

  // Spacing values
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
    "3xl": "64px",
  },

  // Padding values
  padding: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
    "3xl": "64px",
    section: "80px",
    card: "24px",
    button: "12px 24px",
  },

  // Margin values
  margin: {
    auto: "auto",
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
    "3xl": "64px",
  },

  // Gap values
  gap: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    grid: "18px",
    flex: "12px",
  },

  // Border radius
  borderRadius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    card: "16px",
    full: "999px",
  },

  // Shadows
  shadows: {
    card: "0 2px 8px rgba(0, 0, 0, 0.06)",
    button: "0 2px 0 #1d2c36",
    modal: "0 15px 45px rgba(13, 41, 72, 0.27)",
  },

  // Container sizes
  containerSizes: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    wide: "1728px",
    max: "1728px",
  },

  // Layout settings
  layout: {
    container: "1280px",
    maxContainer: "1728px",
    sectionSpacing: "80px",
    navbarHeight: "80px",
    sidebarWidth: "260px",
  },

  // Animation settings
  animation: {
    duration: "300ms",
    easing: "ease-in-out",
    transition: "all 0.2s ease",
  },

  // Button styles
  buttonStyles: {
    primary: {
      paddingHorizontal: "24px",
      paddingVertical: "12px",
      borderRadius: "12px",
      fontWeight: 700,
      fontSize: "14px",
      arrowIconSize: "16px",
      bg: "#dc6048",
      color: "#ffffff",
      border: "2px solid #1f2e38",
      boxShadow: "0 3px 0 #1f2e38",
    },
    secondary: {
      paddingHorizontal: "24px",
      paddingVertical: "12px",
      borderRadius: "12px",
      fontWeight: 700,
      fontSize: "14px",
      bg: "#ffffff",
      color: "#082b50",
      border: "1px solid #bfcbd5",
    },
    outline: {
      paddingHorizontal: "24px",
      paddingVertical: "12px",
      borderRadius: "12px",
      fontWeight: 700,
      fontSize: "14px",
      bg: "transparent",
      color: "#0d3156",
      border: "1px solid #9aa9b5",
    },
  },

  // Spacing Between Elements (Inside Sections)
  elementSpacing: {
    eyebrowToHeading: "12px",
    headingToCards: "24px",
    h2ToAccentBar: "16px",
    h2ToDescription: "16px",
    iconToTitle: "8px",
    titleToDescription: "8px",
    stepTitleToDescription: "12px",
  },

  // Two-Column Split Header Rules
  splitHeader: {
    leftWidthLaptop: "48%",
    rightWidthLaptop: "52%",
    gap: "24px",
    descriptionTopPaddingLaptop: "32px",
  },

  // Common UI settings
  commonUI: {
    cardBorderRadius: "16px",
    cardPaddingMobile: "16px",
    cardPaddingTablet: "20px",
    cardPaddingLaptop: "24px",
    inputHeight: "44px",
    inputBorderRadius: "7px",
  },
} as const;

export type AppConfig = typeof CONFIG;
