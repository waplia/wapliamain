import { Router, type IRouter } from "express";
import { db, mediaAssets, blogPosts, cmsPages } from "@workspace/db";
import { eq, desc, sql } from "drizzle-orm";
import { z } from "zod";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(mediaAssets).orderBy(desc(mediaAssets.createdAt));
  res.json({ media: rows });
});

const createSchema = z.object({
  filename: z.string().min(1).max(300),
  url: z.string().min(1).max(2000),
  mimeType: z.string().max(120).optional().default(""),
  sizeBytes: z.number().int().nonnegative().optional().default(0),
  altText: z.string().max(300).optional().default(""),
});

// Validate that URL points either to a permitted external host (https) or
// to an in-project static path (/uploads/, /assets/). Rejects javascript:
// and data: URLs that could be used for stored XSS via <img src=…>.
function isAllowedUrl(url: string): boolean {
  if (url.startsWith("/uploads/") || url.startsWith("/assets/") || url.startsWith("/static/")) return true;
  try { return new URL(url).protocol === "https:"; } catch { return false; }
}

router.post("/", async (req, res) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "invalid_input" }); return; }
  if (!isAllowedUrl(parsed.data.url)) { res.status(400).json({ error: "url_not_allowed" }); return; }
  const [row] = await db.insert(mediaAssets).values(parsed.data).returning();
  res.status(201).json({ asset: row });
});

router.patch("/:id", async (req, res) => {
  const schema = z.object({ altText: z.string().max(300).optional(), filename: z.string().max(300).optional() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "invalid_input" }); return; }
  const [row] = await db.update(mediaAssets).set(parsed.data).where(eq(mediaAssets.id, Number(req.params.id))).returning();
  res.json({ asset: row });
});

// In-use protection: refuse to delete an asset whose URL is referenced
// from any blog post (cover/content) or CMS page (hero/og_image/sections).
router.get("/:id/usage", async (req, res) => {
  const [asset] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, Number(req.params.id))).limit(1);
  if (!asset) { res.status(404).json({ error: "not_found" }); return; }
  const usage = await collectUsage(asset.url);
  res.json({ asset, usage });
});

router.delete("/:id", async (req, res) => {
  const [asset] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, Number(req.params.id))).limit(1);
  if (!asset) { res.status(404).json({ error: "not_found" }); return; }
  const usage = await collectUsage(asset.url);
  const force = String(req.query.force || "") === "1";
  if (usage.length > 0 && !force) {
    res.status(409).json({ error: "in_use", usage });
    return;
  }
  await db.delete(mediaAssets).where(eq(mediaAssets.id, Number(req.params.id)));
  res.json({ ok: true });
});

async function collectUsage(url: string): Promise<Array<{ entity: string; id: number; slug: string }>> {
  if (!url) return [];
  const [blogHits, cmsHits] = await Promise.all([
    db.select({ id: blogPosts.id, slug: blogPosts.slug })
      .from(blogPosts)
      .where(sql`${blogPosts.coverImage} = ${url} OR ${blogPosts.ogImage} = ${url} OR ${blogPosts.content} LIKE ${"%" + url + "%"}`),
    db.select({ id: cmsPages.id, slug: cmsPages.slug, kind: cmsPages.kind })
      .from(cmsPages)
      .where(sql`${cmsPages.hero} = ${url} OR ${cmsPages.ogImage} = ${url} OR ${cmsPages.sections}::text LIKE ${"%" + url + "%"}`),
  ]);
  return [
    ...blogHits.map((r) => ({ entity: "blog", id: r.id, slug: r.slug })),
    ...cmsHits.map((r) => ({ entity: r.kind, id: r.id, slug: r.slug })),
  ];
}

export default router;
