import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  preloadImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

import { COMPANY } from "@/data/companyInfo";

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.legalName,
  url: "https://waplia.com",
  logo: "https://waplia.com/favicon.svg",
  email: COMPANY.email,
  telephone: COMPANY.phones,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.line1,
    addressLocality: COMPANY.address.city,
    addressRegion: COMPANY.address.state,
    postalCode: COMPANY.address.postal,
    addressCountry: COMPANY.address.country,
  },
  sameAs: [COMPANY.social.facebook, COMPANY.social.instagram, COMPANY.social.pinterest],
  description: COMPANY.description,
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Waplia Digital Solutions",
  url: "https://waplia.com",
};

export function SEO({ title, description, image, url, preloadImage, jsonLd }: SEOProps) {
  const fullTitle = /waplia/i.test(title) ? title : `${title} | Waplia Digital Solutions`;
  const SITE_ORIGIN = 'https://waplia.com';
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  const canonicalUrl = url || (path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path.replace(/\/$/, '')}`);
  const imageUrl = image || '/opengraph.jpg';

  const blocks: Record<string, unknown>[] = [ORG_JSON_LD, SITE_JSON_LD];
  if (jsonLd) {
    if (Array.isArray(jsonLd)) blocks.push(...jsonLd);
    else blocks.push(jsonLd);
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={canonicalUrl} />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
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
