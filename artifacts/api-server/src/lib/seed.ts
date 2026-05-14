import fs from "fs";
import path from "path";
import { db, cmsPages, blogCategories, blogTags, blogPosts } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";
import { logger } from "./logger";

const IMPORTED_DIR = path.resolve(process.cwd(), "../waplia/src/data/imported");

interface ImportedJson {
  requestedSlug?: string;
  title?: string;
  description?: string;
  h1?: string;
  hero?: string;
  intro?: string[];
  sections?: Array<{ heading?: string; paragraphs?: string[]; items?: string[] }>;
  faqs?: Array<{ question?: string; answer?: string }>;
}

function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 120);
}

function readImportedDir(group: string): Array<{ slug: string; data: ImportedJson }> {
  const dir = path.join(IMPORTED_DIR, group);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const slug = f.replace(/\.json$/, "");
      try {
        const data = JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8")) as ImportedJson;
        return { slug: data.requestedSlug || slug, data };
      } catch (err) {
        logger.warn({ err, file: f, group }, "seed: failed to parse imported JSON");
        return null;
      }
    })
    .filter((x): x is { slug: string; data: ImportedJson } => Boolean(x));
}

function normaliseCmsRow(slug: string, data: ImportedJson) {
  return {
    slug,
    title: String(data.title || slug),
    h1: String(data.h1 || data.title || slug),
    description: String(data.description || ""),
    hero: String(data.hero || ""),
    intro: Array.isArray(data.intro) ? data.intro.map(String) : [],
    sections: Array.isArray(data.sections)
      ? data.sections.map((s) => ({
          heading: String(s.heading || ""),
          paragraphs: Array.isArray(s.paragraphs) ? s.paragraphs.map(String) : [],
          items: Array.isArray(s.items) ? s.items.map(String) : [],
        }))
      : [],
    faqs: Array.isArray(data.faqs)
      ? data.faqs.map((f) => ({ question: String(f.question || ""), answer: String(f.answer || "") }))
      : [],
    metaTitle: "",
    metaDescription: String(data.description || ""),
    ogImage: String(data.hero || ""),
    isPublished: true,
    sortOrder: 0,
    source: "imported" as const,
  };
}

interface SeedResult {
  cmsInserted: Record<string, number>;
  cmsTouched: Record<string, number>;
  blogsInserted: number;
  categoriesInserted: number;
  tagsInserted: number;
}

/**
 * Idempotent CMS importer. For each kind/slug not in the DB it inserts a new
 * row. Existing rows are touched only to refresh the cached `description`,
 * `title`, `h1`, and `hero` from the source — body sections (intro/sections/
 * faqs) are NEVER overwritten so editor changes are preserved.
 */
export async function seedCms(): Promise<SeedResult> {
  const groups: Array<{ kind: string; group: string }> = [
    { kind: "service", group: "services" },
    { kind: "industry", group: "industries" },
    { kind: "trending", group: "trending" },
    { kind: "hire", group: "hire" },
  ];
  const cmsInserted: Record<string, number> = {};
  const cmsTouched: Record<string, number> = {};

  for (const { kind, group } of groups) {
    cmsInserted[kind] = 0;
    cmsTouched[kind] = 0;
    const rows = readImportedDir(group);
    for (const { slug, data } of rows) {
      const norm = normaliseCmsRow(slug, data);
      const [existing] = await db
        .select({ id: cmsPages.id, source: cmsPages.source })
        .from(cmsPages)
        .where(and(eq(cmsPages.kind, kind), eq(cmsPages.slug, slug)))
        .limit(1);
      if (!existing) {
        await db.insert(cmsPages).values({ kind, ...norm }).onConflictDoNothing();
        cmsInserted[kind]++;
      } else if (existing.source !== "imported") {
        // Manual rows are owned by the editor — never touched by re-import.
        continue;
      } else {
        // Soft refresh: only metadata-ish fields, never body content.
        await db
          .update(cmsPages)
          .set({
            title: norm.title,
            h1: norm.h1,
            description: norm.description,
            hero: norm.hero,
            updatedAt: new Date(),
          })
          .where(eq(cmsPages.id, existing.id));
        cmsTouched[kind]++;
      }
    }
  }

  // Blog posts (legacy seeder also populated these; keep idempotent)
  const blogsRaw = readImportedDir("blog");
  let blogsInserted = 0;
  for (const { slug, data } of blogsRaw) {
    const [existing] = await db.select({ id: blogPosts.id }).from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
    if (existing) continue;
    const intro = Array.isArray(data.intro) ? data.intro.join("\n\n") : "";
    const body = Array.isArray(data.sections)
      ? data.sections
          .map((s) => `## ${s.heading || ""}\n\n${(s.paragraphs || []).join("\n\n")}`)
          .join("\n\n")
      : "";
    await db
      .insert(blogPosts)
      .values({
        slug,
        title: String(data.title || slug),
        excerpt: String(data.description || ""),
        content: [intro, body].filter(Boolean).join("\n\n"),
        coverImage: String(data.hero || ""),
        category: "",
        tags: [],
        author: "Waplia Team",
        isPublished: true,
        publishedAt: new Date(),
        readingMinutes: 5,
      })
      .onConflictDoNothing();
    blogsInserted++;
  }

  // Default blog categories + tags pulled from existing posts (so the admin
  // taxonomy isn't empty even before any explicit categorisation).
  const distinctCategories = await db
    .selectDistinct({ category: blogPosts.category })
    .from(blogPosts);
  let categoriesInserted = 0;
  for (const { category } of distinctCategories) {
    if (!category) continue;
    const slug = slugify(category);
    if (!slug) continue;
    const r = await db
      .insert(blogCategories)
      .values({ slug, name: category })
      .onConflictDoNothing()
      .returning({ id: blogCategories.id });
    categoriesInserted += r.length;
  }

  // Pull all unique tags from the JSONB arrays via raw SQL.
  const tagRowsRaw = await db.execute(
    sql`SELECT DISTINCT jsonb_array_elements_text(tags) AS tag FROM blog_posts WHERE tags IS NOT NULL`,
  );
  const tagRows = (tagRowsRaw as unknown as { rows?: Array<{ tag: string }> }).rows
    || (tagRowsRaw as unknown as Array<{ tag: string }>);
  let tagsInserted = 0;
  for (const row of tagRows as Array<{ tag: string }>) {
    const tag = String(row.tag || "");
    const slug = slugify(tag);
    if (!slug) continue;
    const r = await db
      .insert(blogTags)
      .values({ slug, name: tag })
      .onConflictDoNothing()
      .returning({ id: blogTags.id });
    tagsInserted += r.length;
  }

  return { cmsInserted, cmsTouched, blogsInserted, categoriesInserted, tagsInserted };
}
