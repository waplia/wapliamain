// Map of URLs whose slug differs between waplia.com (legacy) and the new
// Replit build. The deployment layer (or a Cloudflare/Netlify _redirects file)
// should issue a 301 from `from` -> `to` so we preserve the SEO authority
// from the live site after the cutover.
//
// Only legitimate slug differences belong here. Same-slug pages do NOT need
// an entry — they are 1:1 and don't redirect.
//
// SCOPE NOTE: This file enumerates *bespoke* per-URL redirects only
// (currently 6 portfolio rename redirects + the singular `/career` rename).
// Two prefix-level migrations are *intentionally* NOT enumerated here and
// are instead handled as platform-level wildcard rules at deploy time
// (see SEO_MIGRATION_AUDIT.md):
//   1. /hire-developers/<slug>  -> /hire/<slug>   for every HIRE_DEVELOPERS slug
//   2. /<blog-slug>             -> /blog/<slug>   for every BLOG_POSTS slug
// Encoding ~120 prefix redirects in this file would duplicate canonical.ts /
// blogIndex.ts and drift over time; the platform rule references those
// arrays directly.
export interface Redirect {
  from: string;
  to: string;
  reason: string;
}

export const REDIRECTS: Redirect[] = [
  // Some live waplia.com portfolio entries used a generic
  // "business-card-design-N" slug. The new build uses readable slugs.
  { from: "/portfolio/business-card-design", to: "/portfolio/houzzworks", reason: "Renamed portfolio slug to readable brand name" },
  { from: "/portfolio/business-card-design-2", to: "/portfolio/swadhub", reason: "Renamed portfolio slug to readable brand name" },
  { from: "/portfolio/business-card-design-3", to: "/portfolio/rtx-computer", reason: "Renamed portfolio slug to readable brand name" },
  { from: "/portfolio/business-card-design-4", to: "/portfolio/lovemeall", reason: "Renamed portfolio slug to readable brand name" },
  { from: "/portfolio/business-card-design-5", to: "/portfolio/cluenex", reason: "Renamed portfolio slug to readable brand name" },
  { from: "/portfolio/business-card-design-6", to: "/portfolio/apitxt", reason: "Renamed portfolio slug to readable brand name" },

  // Live site uses /careers; the new build standardises on the singular form.
  { from: "/careers", to: "/career", reason: "Standardised career page slug" },
];
