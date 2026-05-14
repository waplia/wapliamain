import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from "react";
import { COMPANY, OFFICES } from "@/data/companyInfo";
import { useSiteConfig, settingString, settingPresent } from "@/lib/siteConfig";
import { SOCIAL_FIELDS } from "@/lib/brandingKeys";

interface SeoOverride {
  title?: string;
  description?: string;
  ogImage?: string;
  canonical?: string;
  noindex?: boolean;
}

const seoCache = new Map<string, SeoOverride | null>();
function useSeoOverride(path: string): SeoOverride | null {
  const [ov, setOv] = useState<SeoOverride | null>(seoCache.get(path) ?? null);
  useEffect(() => {
    if (seoCache.has(path)) {
      setOv(seoCache.get(path) ?? null);
      return;
    }
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}api/site-config/seo?path=${encodeURIComponent(path)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { override?: SeoOverride } | null) => {
        const v = d?.override ?? null;
        seoCache.set(path, v);
        if (!cancelled) setOv(v);
      })
      .catch(() => {
        seoCache.set(path, null);
      });
    return () => {
      cancelled = true;
    };
  }, [path]);
  return ov;
}

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  preloadImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function buildOrgJsonLd(cfg: ReturnType<typeof useSiteConfig>) {
  const siteName = settingString(cfg, "site.name", COMPANY.legalName);
  const description = settingString(cfg, "site.description", COMPANY.description);
  const logoRel = settingString(cfg, "branding.logo", "/favicon.svg");
  const logoUrl = /^https?:/i.test(logoRel) ? logoRel : `${COMPANY.url}${logoRel.startsWith("/") ? "" : "/"}${logoRel}`;
  const sameAs = SOCIAL_FIELDS
    .map((f) => {
      const override = settingPresent(cfg, f.key);
      return override !== undefined ? override : f.fallback;
    })
    .filter(Boolean);
  // Include arbitrary social.* keys configured in admin.
  const knownSocialKeys = new Set(SOCIAL_FIELDS.map((f) => f.key));
  for (const [k, v] of Object.entries(cfg?.settings || {})) {
    if (k.startsWith("social.") && !knownSocialKeys.has(k) && typeof v === "string" && v) sameAs.push(v);
  }
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: COMPANY.url,
    logo: logoUrl,
    email: COMPANY.email,
    telephone: COMPANY.phones,
    address: OFFICES.map((o) => ({
      "@type": "PostalAddress",
      streetAddress: [o.line1, o.line2].filter(Boolean).join(", "),
      addressLocality: o.city,
      addressRegion: o.region,
      postalCode: o.postal,
      addressCountry: o.countryCode,
    })),
    sameAs,
    description,
  };
}

const LOCAL_BUSINESS_BLOCKS = OFFICES.map((o) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${COMPANY.url}/#office-${o.key}`,
  name: `${COMPANY.legalName} — ${o.city}`,
  url: COMPANY.url,
  telephone: o.phone || COMPANY.phones[0],
  email: COMPANY.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: [o.line1, o.line2].filter(Boolean).join(", "),
    addressLocality: o.city,
    addressRegion: o.region,
    postalCode: o.postal,
    addressCountry: o.countryCode,
  },
}));

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: COMPANY.legalName,
  url: COMPANY.url,
};

export function SEO({ title, description, image, url, preloadImage, jsonLd }: SEOProps) {
  const SITE_ORIGIN = COMPANY.url;
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  // CMS overrides win over per-page props; per-page props win over defaults.
  const ov = useSeoOverride(path);
  const cfg = useSiteConfig();
  const siteName = settingString(cfg, "site.name", COMPANY.legalName);
  const defaultOg = settingString(cfg, "branding.ogImage", "/opengraph.jpg");
  const effTitle = ov?.title || title;
  const effDescription = ov?.description || description || settingString(cfg, "site.description", COMPANY.description);
  const brandToken = (siteName.split(/\s+/)[0] || "waplia").replace(/[^a-zA-Z0-9]/g, "");
  const fullTitle = brandToken && new RegExp(brandToken, "i").test(effTitle) ? effTitle : `${effTitle} | ${siteName}`;
  const canonicalUrl =
    ov?.canonical ||
    url ||
    (path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path.replace(/\/$/, '')}`);
  const imageUrl = ov?.ogImage || image || defaultOg;

  const blocks: Record<string, unknown>[] = [buildOrgJsonLd(cfg), { ...SITE_JSON_LD, name: siteName }, ...LOCAL_BUSINESS_BLOCKS];
  if (jsonLd) {
    if (Array.isArray(jsonLd)) blocks.push(...jsonLd);
    else blocks.push(jsonLd);
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={effDescription} />
      {ov?.noindex && <meta name="robots" content="noindex,nofollow" />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={effDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={effDescription} />
      <meta name="twitter:image" content={imageUrl} />

      <link rel="canonical" href={canonicalUrl} />
      {preloadImage && <link rel="preload" as="image" href={preloadImage} />}

      {blocks.map((block, i) => (
        <script type="application/ld+json" key={i}>
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  );
}
