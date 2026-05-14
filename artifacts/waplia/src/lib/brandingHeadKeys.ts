// Branding settings keys that the index.html boot script and the
// vite request-time injection plugin consume for first-paint head
// hydration. Keep this list zero-dependency so it can be imported
// from both the React app and the Vite plugin (which runs in Node).
export const HEAD_BRANDING_KEYS = [
  "site.name",
  "site.description",
  "site.tagline",
  "branding.logo",
  "branding.favicon",
  "branding.appleIcon",
  "branding.ogImage",
  "branding.themeColor",
] as const;

export type HeadBrandingKey = (typeof HEAD_BRANDING_KEYS)[number];
