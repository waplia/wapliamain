/**
 * Lazy loader for scraped pages from src/data/imported/<group>/<slug>.json.
 *
 * Pages are loaded on-demand via Vite's lazy import.meta.glob so the main
 * bundle does NOT include the full ~5MB of scraped content. Each page is
 * fetched as a separate code-split chunk the first time it is requested.
 *
 * Pages are keyed by `<group>/<slug>` to avoid collisions between groups
 * (e.g. on-demand-app-development exists in both blog/ and services/).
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

export type ImportedGroup =
  | "services"
  | "industries"
  | "trending"
  | "hire"
  | "blog"
  | "portfolio"
  | "static";

const loaders = import.meta.glob<{ default: ImportedPage }>(
  "../data/imported/**/*.json",
);

// Build group/slug -> loader map at module init (cheap; no JSON parsed yet).
const byGroupSlug: Record<string, () => Promise<{ default: ImportedPage }>> = {};

for (const [path, loader] of Object.entries(loaders)) {
  // path like "../data/imported/services/foo.json"
  const m = path.match(/imported\/([^/]+)\/([^/]+)\.json$/);
  if (!m) continue;
  const [, group, fileSlug] = m;
  byGroupSlug[`${group}/${fileSlug}`] = loader;
  // Portfolio JSON filenames are "em_portfolios__<slug>" — also expose them
  // under the legacy requestedSlug "em_portfolios/<slug>" used by canonical.
  if (group === "portfolio" && fileSlug.startsWith("em_portfolios__")) {
    byGroupSlug[`portfolio/${fileSlug.replace("em_portfolios__", "em_portfolios/")}`] = loader;
  }
}

const cache: Record<string, ImportedPage | undefined> = {};

export async function loadImportedPage(
  group: ImportedGroup | ImportedGroup[],
  slug: string,
): Promise<ImportedPage | undefined> {
  const groups = Array.isArray(group) ? group : [group];
  const key = `${groups.join("|")}/${slug}`;
  if (key in cache) return cache[key];
  for (const g of groups) {
    const loader = byGroupSlug[`${g}/${slug}`];
    if (loader) {
      const mod = await loader();
      cache[key] = mod.default;
      return mod.default;
    }
  }
  cache[key] = undefined;
  return undefined;
}

export function useImportedPage(
  group: ImportedGroup | ImportedGroup[],
  slug: string,
): { page: ImportedPage | undefined; loading: boolean } {
  const groups = Array.isArray(group) ? group : [group];
  const key = `${groups.join("|")}/${slug}`;
  const [page, setPage] = useState<ImportedPage | undefined>(() => cache[key]);
  const [loading, setLoading] = useState<boolean>(!(key in cache));

  useEffect(() => {
    let cancelled = false;
    if (key in cache) {
      setPage(cache[key]);
      setLoading(false);
      return;
    }
    setLoading(true);
    loadImportedPage(group, slug).then((p) => {
      if (!cancelled) {
        setPage(p);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [key, group, slug]);

  return { page, loading };
}
