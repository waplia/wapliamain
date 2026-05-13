import { Helmet } from 'react-helmet-async';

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
  name: "Waplia Digital Solutions",
  url: "https://waplia.com",
  logo: "https://waplia.com/favicon.svg",
  sameAs: [
    "https://twitter.com/",
    "https://www.linkedin.com/",
    "https://github.com/",
  ],
  description:
    "Waplia is a global engineering studio building mobile, AI, cloud, and enterprise software for ambitious companies in 70+ countries.",
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Waplia Digital Solutions",
  url: "https://waplia.com",
};

export function SEO({ title, description, image, url, preloadImage, jsonLd }: SEOProps) {
  const fullTitle = /waplia/i.test(title) ? title : `${title} | Waplia Digital Solutions`;
  const canonicalUrl = url || (typeof window !== 'undefined'
    ? (window.location.pathname === '/' ? `${window.location.origin}/` : `${window.location.origin}${window.location.pathname.replace(/\/$/, '')}`)
    : 'https://waplia.com/');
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
