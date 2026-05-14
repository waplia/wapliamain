/**
 * Lazy loader for scraped pages from src/data/imported/<group>/<slug>.json.
 *
 * Pages are loaded on-demand via Vite's lazy import.meta.glob so the main
 * bundle does NOT include the full ~5MB of scraped content. Each page is
 * fetched as a separate code-split chunk the first time it is requested.
 */
import { useEffect, useState } from "react";

export interface ImportedPage {
  requestedSlug: string;
  title: string;
  description: string;
  h1: string;
  hero?: string;
  intro: string[];
  sections: Array<{ heading: string; paragraphs: string[]; items: string[] }>;
  faqs: Array<{ question: string; answer: string }>;
}

const loaders = import.meta.glob<{ default: ImportedPage }>(
  "../data/imported/**/*.json",
);

// Build a slug -> loader map at module init (cheap; no JSON parsed yet).
const bySlug: Record<string, () => Promise<{ default: ImportedPage }>> = {};
const byRequestedSlug: Record<string, () => Promise<{ default: ImportedPage }>> = {};

for (const [path, loader] of Object.entries(loaders)) {
  const fileSlug = path.replace(/^.*\//, "").replace(/\.json$/, "");
  bySlug[fileSlug] = loader;
  // em_portfolios__avo-tv -> em_portfolios/avo-tv (handles the "/" in original requestedSlug)
  if (fileSlug.startsWith("em_portfolios__")) {
    byRequestedSlug[fileSlug.replace("em_portfolios__", "em_portfolios/")] = loader;
  }
}

const cache: Record<string, ImportedPage | undefined> = {};

export async function loadImportedPage(slug: string): Promise<ImportedPage | undefined> {
  if (slug in cache) return cache[slug];
  const loader = bySlug[slug] || byRequestedSlug[slug];
  if (!loader) {
    cache[slug] = undefined;
    return undefined;
  }
  const mod = await loader();
  cache[slug] = mod.default;
  return mod.default;
}

export function useImportedPage(slug: string): { page: ImportedPage | undefined; loading: boolean } {
  const [page, setPage] = useState<ImportedPage | undefined>(() => cache[slug]);
  const [loading, setLoading] = useState<boolean>(!(slug in cache));

  useEffect(() => {
    let cancelled = false;
    if (slug in cache) {
      setPage(cache[slug]);
      setLoading(false);
      return;
    }
    setLoading(true);
    loadImportedPage(slug).then((p) => {
      if (!cancelled) {
        setPage(p);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { page, loading };
}
