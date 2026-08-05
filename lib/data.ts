import productsData from "@/data/products.json";
import packagesData from "@/data/packages.json";
import portalData from "@/data/portal.json";
import publicData from "@/data/public.json";
import blogData from "@/data/blog.json";
import genericPagesData from "@/data/genericPages.json";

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

export const eventTypes: string[] = productsData.eventTypes;
export const categories: [string, string, string][] = productsData.categories as [string, string, string][];
export const coreHireProducts: HireProduct[] = productsData.coreHireProducts;
export const additionalHireProducts: HireProduct[] = productsData.additionalHireProducts;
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

export const showcaseCards = publicData.showcaseCards;
export const publicReviews = publicData.publicReviews;
export const helpTopics: [string, string, string][] = publicData.helpTopics as [string, string, string][];

export const guides: [string, string, string][] = blogData.guides as [string, string, string][];

export const genericPages = genericPagesData as unknown as Record<
  string,
  {
    title: string;
    eyebrow: string;
    text: string;
    image: string;
    items: [string, string][];
  }
>;

