import { Router, type IRouter } from "express";
import { db, siteSettings, navMenus, testimonials, faqs, blogPosts, pages, seoOverrides, cmsPages } from "@workspace/db";
import { eq, asc, desc, and, or, isNull, sql } from "drizzle-orm";
import { verifyPreviewToken } from "../lib/preview";

const router: IRouter = Router();

let cache: { data: unknown; at: number } | null = null;
const TTL_MS = 30_000;

export function clearSiteConfigCache() {
  cache = null;
}

router.get("/", async (_req, res) => {
  if (cache && Date.now() - cache.at < TTL_MS) {
    res.json(cache.data);
    return;
  }
  const [settingsRows, menus, pubTestimonials, pubFaqs] = await Promise.all([
    db.select().from(siteSettings),
    db.select().from(navMenus),
    db.select().from(testimonials).where(eq(testimonials.isPublished, true)).orderBy(asc(testimonials.sortOrder)),
    // Root site-config returns ONLY global FAQs; placement-scoped rows are
    // surfaced via GET /api/site-config/faqs?placement=… so they do not
    // bleed into pages that don't expect them.
    db.select().from(faqs).where(and(eq(faqs.isPublished, true), or(eq(faqs.placement, ""), eq(faqs.placement, "global"), isNull(faqs.placement)))).orderBy(asc(faqs.sortOrder)),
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

router.get("/blogs/:slug", async (req, res) => {
  const previewToken = String(req.query.preview || "");
  const previewOk = previewToken && verifyPreviewToken(previewToken, "blog_post", req.params.slug);
  const where = previewOk
    ? eq(blogPosts.slug, req.params.slug)
    : and(
        eq(blogPosts.slug, req.params.slug),
        eq(blogPosts.isPublished, true),
        or(isNull(blogPosts.scheduledAt), sql`${blogPosts.scheduledAt} <= now()`),
      );
  const [row] = await db.select().from(blogPosts).where(where).limit(1);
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

const KIND_MAP: Record<string, string> = {
  service: "service",
  industry: "industry",
  trending: "trending",
  hire: "hire",
};

// Public read for the structured cms_pages records. Returns the page in
// the *same JSON shape* as the static `imported/**/<slug>.json` files so
// the frontend `useImportedPage` hook can transparently swap a CMS row in
// for the bundled static file when present.
router.get("/cms/:kind/:slug", async (req, res) => {
  const kind = KIND_MAP[req.params.kind];
  if (!kind) {
    res.status(404).json({ error: "unknown_kind" });
    return;
  }
  // Editors can pass ?preview=<token> to view an unpublished draft of a
  // CMS page without authenticating in this browser. The token is HMAC
  // signed and short-lived (30 min by default).
  const previewToken = String(req.query.preview || "");
  const previewOk = previewToken && verifyPreviewToken(previewToken, "cms_page", `${kind}:${req.params.slug}`);
  const baseWhere = and(eq(cmsPages.kind, kind), eq(cmsPages.slug, req.params.slug));
  const where = previewOk ? baseWhere : and(baseWhere, eq(cmsPages.isPublished, true));
  const [row] = await db.select().from(cmsPages).where(where).limit(1);
  if (!row) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({
    page: {
      requestedSlug: row.slug,
      title: row.title,
      description: row.description || "",
      h1: row.h1 || row.title,
      hero: row.hero || "",
      intro: row.intro || [],
      sections: row.sections || [],
      faqs: row.faqs || [],
    },
  });
});

// Lightweight FAQ filter by placement so any public page can pull
// placement-scoped FAQs (e.g. ?placement=service:web-development).
router.get("/faqs", async (req, res) => {
  const placement = String(req.query.placement || "");
  const where = placement
    ? and(
        eq(faqs.isPublished, true),
        or(eq(faqs.placement, placement), eq(faqs.placement, ""), isNull(faqs.placement)),
      )
    : eq(faqs.isPublished, true);
  const rows = await db.select().from(faqs).where(where).orderBy(asc(faqs.sortOrder));
  res.json({ faqs: rows });
});

// Hide blog posts whose scheduledAt is still in the future.
router.get("/blogs", async (_req, res) => {
  const rows = await db
    .select()
    .from(blogPosts)
    .where(
      and(
        eq(blogPosts.isPublished, true),
        or(isNull(blogPosts.scheduledAt), sql`${blogPosts.scheduledAt} <= now()`),
      ),
    )
    .orderBy(desc(blogPosts.publishedAt));
  res.json({ blogs: rows });
});

export default router;
