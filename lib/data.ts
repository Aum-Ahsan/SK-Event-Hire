import productsData from "@/data/pages/products.json";
import packagesData from "@/data/pages/packages.json";
import portalData from "@/data/portal.json";
import galleryData from "@/data/pages/gallery.json";
import blogData from "@/data/pages/blog.json";
import aboutData from "@/data/pages/about.json";
import reviewsData from "@/data/pages/reviews.json";
import helpData from "@/data/pages/help.json";

export type Stage = {
  key: string;
  title: string;
  eyebrow: string;
  description: string;
  step?: string;
  primary?: string;
  secondary?: string;
};

export type HireProduct = {
  slug: string;
  name: string;
  category: string;
  price: string;
  summary: string;
  image: string;
  description: string;
  dimensions: string;
  capacity: string;
  finish: string;
  minimum: string;
};

export const eventTypes: string[] = productsData.eventTypes || [
  "Wedding or engagement",
  "Birthday or private party",
  "Corporate event",
  "Outdoor garden party",
];
export const categories: [string, string, string][] = (productsData.categories || productsData.subcategories) as [string, string, string][];
export const coreHireProducts: HireProduct[] = productsData.coreHireProducts;
export const additionalHireProducts: HireProduct[] = productsData.additionalHireProducts || [];
export const hireProducts: HireProduct[] = [...coreHireProducts, ...additionalHireProducts];

export const curatedPackages: [string, string, string, string][] = packagesData.curatedPackages as [string, string, string, string][];
export const eventPackages = packagesData.eventPackages;

export const stages: Stage[] = portalData.stages;
export const bookings = portalData.bookings;
export const items = portalData.items;
export const quoteSteps = portalData.quoteSteps;
export const quotationStages = portalData.quotationStages;
export const accountData = portalData.accountData as unknown as Record<
  string,
  {
    title: string;
    active: string;
    eyebrow?: string;
    text?: string;
    cards?: [string, string, string][];
  }
>;

export const showcaseCards = galleryData.showcaseCards;
export const publicReviews = reviewsData.publicReviews || [];
export const helpTopics: [string, string, string][] = (helpData.helpTopics || []) as [string, string, string][];

export const guides: [string, string, string][] = (blogData.guides || []) as [string, string, string][];

export const genericPages = {
  about: {
    title: aboutData.hero.title,
    eyebrow: aboutData.hero.kicker,
    text: aboutData.hero.subtitle,
    image: aboutData.hero.image,
    items: [],
  },
} as unknown as Record<
  string,
  {
    title: string;
    eyebrow: string;
    text: string;
    image: string;
    items: [string, string][];
  }
>;
