import { Router, type IRouter } from "express";
import { db, cmsPages, blogPosts, pages } from "@workspace/db";
import { eq, and, isNull, or, sql } from "drizzle-orm";

const router: IRouter = Router();

const SITE = process.env.SITE_URL || "https://waplia.com";

const STATIC_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/industries", changefreq: "monthly", priority: "0.8" },
  { path: "/trending-solutions", changefreq: "monthly", priority: "0.8" },
  { path: "/hire-developers", changefreq: "monthly", priority: "0.8" },
  { path: "/portfolio", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/blog", changefreq: "weekly", priority: "0.7" },
  { path: "/contact", changefreq: "yearly", priority: "0.7" },
];

function buildSitemap(urls: Array<{ loc: string; changefreq: string; priority: string; lastmod?: string }>): string {
  const body = urls.map((u) =>
    `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}<changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

async function collectUrls() {
  const [allCms, allBlogs, allPages] = await Promise.all([
    db.select({ kind: cmsPages.kind, slug: cmsPages.slug, updatedAt: cmsPages.updatedAt })
      .from(cmsPages).where(eq(cmsPages.isPublished, true)),
    db.select({ slug: blogPosts.slug, updatedAt: blogPosts.updatedAt })
      .from(blogPosts).where(and(eq(blogPosts.isPublished, true), or(isNull(blogPosts.scheduledAt), sql`${blogPosts.scheduledAt} <= now()`))),
    db.select({ slug: pages.slug, updatedAt: pages.updatedAt }).from(pages).where(eq(pages.isPublished, true)),
  ]);
  // Must match the public app routes in artifacts/waplia/src/App.tsx —
  // /trending-solutions/:slug and /hire/:slug (NOT /hire-developers/:slug).
  const KIND_PREFIX: Record<string, string> = { service: "/services/", industry: "/industries/", trending: "/trending-solutions/", hire: "/hire/" };
  const dynamic = [
    ...allCms.map((r) => ({ loc: `${SITE}${KIND_PREFIX[r.kind] || "/"}${r.slug}`, changefreq: "monthly", priority: "0.7", lastmod: r.updatedAt?.toISOString().slice(0, 10) })),
    ...allBlogs.map((r) => ({ loc: `${SITE}/blog/${r.slug}`, changefreq: "monthly", priority: "0.6", lastmod: r.updatedAt?.toISOString().slice(0, 10) })),
    ...allPages.map((r) => ({ loc: `${SITE}/${r.slug}`, changefreq: "monthly", priority: "0.6", lastmod: r.updatedAt?.toISOString().slice(0, 10) })),
  ];
  return [...STATIC_ROUTES.map((r) => ({ loc: `${SITE}${r.path}`, changefreq: r.changefreq, priority: r.priority })), ...dynamic];
}

// Live-generated sitemap reflecting current DB state. Static prebuild
// sitemap (artifacts/waplia/public/sitemap.xml) is still the served file
// for crawlers; this admin endpoint lets editors preview / verify the
// list without redeploying.
router.get("/preview", async (_req, res) => {
  const urls = await collectUrls();
  res.json({ count: urls.length, urls });
});

router.get("/xml", async (_req, res) => {
  const urls = await collectUrls();
  res.type("application/xml").send(buildSitemap(urls));
});

export default router;
