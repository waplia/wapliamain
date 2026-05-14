import { Router, type IRouter } from "express";
import { db, siteSettings, navMenus, testimonials, faqs, blogPosts, pages, seoOverrides } from "@workspace/db";
import { eq, asc, desc, and } from "drizzle-orm";

const router: IRouter = Router();

let cache: { data: unknown; at: number } | null = null;
const TTL_MS = 30_000;

router.get("/", async (_req, res) => {
  if (cache && Date.now() - cache.at < TTL_MS) {
    res.json(cache.data);
    return;
  }
  const [settingsRows, menus, pubTestimonials, pubFaqs] = await Promise.all([
    db.select().from(siteSettings),
    db.select().from(navMenus),
    db.select().from(testimonials).where(eq(testimonials.isPublished, true)).orderBy(asc(testimonials.sortOrder)),
    db.select().from(faqs).where(eq(faqs.isPublished, true)).orderBy(asc(faqs.sortOrder)),
  ]);
  const settings: Record<string, unknown> = {};
  for (const r of settingsRows) settings[r.key] = r.value;
  const menusByLocation: Record<string, unknown> = {};
  for (const m of menus) menusByLocation[m.location] = m.items;
  const data = {
    settings,
    menus: menusByLocation,
    testimonials: pubTestimonials,
    faqs: pubFaqs,
  };
  cache = { data, at: Date.now() };
  res.json(data);
});

router.get("/blogs", async (_req, res) => {
  const rows = await db.select().from(blogPosts).where(eq(blogPosts.isPublished, true)).orderBy(desc(blogPosts.publishedAt));
  res.json({ blogs: rows });
});

router.get("/blogs/:slug", async (req, res) => {
  const [row] = await db.select().from(blogPosts).where(and(eq(blogPosts.slug, req.params.slug), eq(blogPosts.isPublished, true))).limit(1);
  if (!row) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ blog: row });
});

router.get("/pages/:slug", async (req, res) => {
  const [row] = await db.select().from(pages).where(and(eq(pages.slug, req.params.slug), eq(pages.isPublished, true))).limit(1);
  if (!row) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ page: row });
});

router.get("/seo", async (req, res) => {
  const path = String(req.query.path || "");
  if (!path) {
    res.json({ override: null });
    return;
  }
  const [row] = await db.select().from(seoOverrides).where(eq(seoOverrides.path, path)).limit(1);
  res.json({ override: row || null });
});

export default router;
