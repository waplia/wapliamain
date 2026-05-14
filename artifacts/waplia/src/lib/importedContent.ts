/**
 * Loads scraped pages from src/data/imported/<group>/<slug>.json.
 * Slugs are unique across the site, so we expose a single by-slug map.
 */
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

const modules = import.meta.glob<{ default: ImportedPage }>(
  "../data/imported/**/*.json",
  { eager: true, import: "default" },
);

const bySlug: Record<string, ImportedPage> = {};
for (const [path, page] of Object.entries(modules)) {
  // path like "../data/imported/services/ai-development.json"
  const fileSlug = path.replace(/^.*\//, "").replace(/\.json$/, "");
  // Portfolio uses "em_portfolios__<slug>" filename for "em_portfolios/<slug>" requestedSlug
  const data = page as unknown as ImportedPage;
  if (data?.requestedSlug) bySlug[data.requestedSlug] = data;
  // Also expose the cleaned filename slug as a key
  bySlug[fileSlug] = data as ImportedPage;
}

export function getImportedPage(slug: string): ImportedPage | undefined {
  return bySlug[slug];
}

export function listImportedSlugs(): string[] {
  return Object.keys(bySlug);
}
