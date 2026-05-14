import { COMPANY } from "@/data/companyInfo";

export interface BrandingField {
  key: string;
  label: string;
  fallback: string;
  hint?: string;
}

export const IDENTITY_FIELDS: BrandingField[] = [
  { key: "site.name", label: "Site name", fallback: COMPANY.legalName },
  { key: "site.shortName", label: "Short name", fallback: COMPANY.shortName, hint: "Used in navbar / footer logos." },
  { key: "site.tagline", label: "Tagline", fallback: COMPANY.tagline },
  { key: "site.description", label: "Default meta description", fallback: COMPANY.description },
  {
    key: "footer.copyright",
    label: "Footer copyright text",
    fallback: `© ${new Date().getFullYear()} ${COMPANY.legalName}. All rights reserved.`,
    hint: "Shown in the legal row at the bottom of every page.",
  },
];

export const ASSET_FIELDS: BrandingField[] = [
  {
    key: "branding.logo",
    label: "Main logo (light backgrounds)",
    fallback: "",
    hint: "Square or wide PNG/SVG. Recommended at least 256×256 or 512px wide. Leave blank to use the built-in gradient W mark.",
  },
  {
    key: "branding.logoDark",
    label: "Logo (dark backgrounds, optional)",
    fallback: "",
    hint: "Optional alternate logo for the dark footer. Falls back to the main logo.",
  },
  {
    key: "branding.favicon",
    label: "Favicon",
    fallback: "/favicon.svg",
    hint: "Square PNG or SVG, at least 64×64.",
  },
  {
    key: "branding.appleIcon",
    label: "Apple touch icon",
    fallback: "/favicon.svg",
    hint: "Square PNG, 180×180 recommended.",
  },
  {
    key: "branding.ogImage",
    label: "Default social share image (Open Graph)",
    fallback: "/opengraph.jpg",
    hint: "JPG or PNG, 1200×630 recommended.",
  },
  {
    key: "branding.themeColor",
    label: "Browser theme color",
    fallback: "#0d0d0d",
    hint: "Hex color used by mobile browsers for the address bar.",
  },
];

export interface SocialField {
  key: string;
  label: string;
  fallback: string;
}

export const SOCIAL_FIELDS: SocialField[] = [
  { key: "social.facebook", label: "Facebook", fallback: COMPANY.social.facebook },
  { key: "social.instagram", label: "Instagram", fallback: COMPANY.social.instagram },
  { key: "social.linkedin", label: "LinkedIn", fallback: "" },
  { key: "social.twitter", label: "X / Twitter", fallback: COMPANY.social.twitter || "" },
  { key: "social.youtube", label: "YouTube", fallback: "" },
  { key: "social.pinterest", label: "Pinterest", fallback: COMPANY.social.pinterest },
  { key: "social.whatsapp", label: "WhatsApp", fallback: "" },
  { key: "social.github", label: "GitHub", fallback: "" },
];

// All keys (for cache busting and looking up fallbacks).
export const ALL_BRANDING_KEYS = [
  ...IDENTITY_FIELDS.map((f) => f.key),
  ...ASSET_FIELDS.map((f) => f.key),
  ...SOCIAL_FIELDS.map((f) => f.key),
];

export function brandingFallback(key: string): string {
  const f =
    IDENTITY_FIELDS.find((x) => x.key === key) ||
    ASSET_FIELDS.find((x) => x.key === key) ||
    SOCIAL_FIELDS.find((x) => x.key === key);
  return f?.fallback ?? "";
}
