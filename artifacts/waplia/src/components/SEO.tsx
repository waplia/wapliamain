import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from "react";
import { COMPANY, OFFICES } from "@/data/companyInfo";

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

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.legalName,
  url: COMPANY.url,
  logo: `${COMPANY.url}/favicon.svg`,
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
  sameAs: [COMPANY.social.facebook, COMPANY.social.instagram, COMPANY.social.pinterest],
  description: COMPANY.description,
};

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
  const effTitle = ov?.title || title;
  const effDescription = ov?.description || description;
  const fullTitle = /waplia/i.test(effTitle) ? effTitle : `${effTitle} | Waplia Digital Solutions`;
  const canonicalUrl =
    ov?.canonical ||
    url ||
    (path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path.replace(/\/$/, '')}`);
  const imageUrl = ov?.ogImage || image || '/opengraph.jpg';

  const blocks: Record<string, unknown>[] = [ORG_JSON_LD, SITE_JSON_LD, ...LOCAL_BUSINESS_BLOCKS];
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
