import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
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

export function SEO({ title, description, image, url, jsonLd }: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | Waplia Digital Solutions`;
    document.title = fullTitle;

    const setMeta = (name: string, content: string, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (isProperty) {
          element.setAttribute('property', name);
        } else {
          element.setAttribute('name', name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('description', description);
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:type', 'website', true);
    setMeta('og:image', image ?? '/opengraph.jpg', true);
    setMeta('og:url', url ?? window.location.href, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', image ?? '/opengraph.jpg');

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url ?? window.location.href);

    const blocks: Record<string, unknown>[] = [ORG_JSON_LD, SITE_JSON_LD];
    if (jsonLd) {
      if (Array.isArray(jsonLd)) blocks.push(...jsonLd);
      else blocks.push(jsonLd);
    }

    const existing = document.querySelectorAll('script[data-seo-jsonld="true"]');
    existing.forEach((el) => el.parentNode?.removeChild(el));
    for (const block of blocks) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.text = JSON.stringify(block);
      document.head.appendChild(script);
    }
  }, [title, description, image, url, jsonLd]);

  return null;
}
