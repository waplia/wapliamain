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
  sections: Array<{ heading: string; paragraphs: string[]; items: string[]; image?: string }>;
  faqs: Array<{ question: string; answer: string }>;
  // Optional per-section images keyed by section index (0-based). When
  // present they take precedence over section.image and over the
  // automatic in-body hero injection.
  sectionImages?: Record<string, string>;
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

// Groups whose content is also stored in the CMS (cms_pages). For these,
// we try the API first and fall back to the bundled static JSON. Other
// groups (portfolio, static, blog) stay file-only — the API has no rows
// for them.
const CMS_KIND_BY_GROUP: Partial<Record<ImportedGroup, string>> = {
  services: "service",
  industries: "industry",
  trending: "trending",
  hire: "hire",
};

function getPreviewToken(): string {
  if (typeof window === "undefined") return "";
  const t = new URLSearchParams(window.location.search).get("preview");
  return t ? `?preview=${encodeURIComponent(t)}` : "";
}

async function fetchCmsPage(group: ImportedGroup, slug: string): Promise<ImportedPage | undefined> {
  const kind = CMS_KIND_BY_GROUP[group];
  if (!kind) return undefined;
  try {
    const qs = getPreviewToken();
    const res = await fetch(`${import.meta.env.BASE_URL}api/site-config/cms/${kind}/${encodeURIComponent(slug)}${qs}`);
    if (!res.ok) return undefined;
    const data = (await res.json()) as { page?: ImportedPage };
    return data.page;
  } catch {
    // Network / API down — caller falls back to the static JSON below.
    return undefined;
  }
}

export async function loadImportedPage(
  group: ImportedGroup | ImportedGroup[],
  slug: string,
): Promise<ImportedPage | undefined> {
  const groups = Array.isArray(group) ? group : [group];
  // Include the preview token in the cache key so a draft preview load is
  // never returned to a non-preview visitor (and vice versa).
  const previewKey = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("preview") || ""
    : "";
  const key = `${groups.join("|")}/${slug}${previewKey ? `::p=${previewKey}` : ""}`;
  if (key in cache) return cache[key];
  // Try the CMS first for groups that have an API equivalent. If absent or
  // the network fails, fall through to the bundled static JSON so the
  // public site never regresses.
  for (const g of groups) {
    if (CMS_KIND_BY_GROUP[g]) {
      const live = await fetchCmsPage(g, slug);
      if (live) {
        cache[key] = live;
        return live;
      }
    }
  }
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
  const previewKey = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("preview") || ""
    : "";
  const key = `${groups.join("|")}/${slug}${previewKey ? `::p=${previewKey}` : ""}`;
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
