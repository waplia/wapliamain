import { Router, type IRouter } from "express";
import { db, leads, blogPosts, pages, testimonials, faqs, cmsPages, mediaAssets, seoOverrides } from "@workspace/db";
import { sql, desc } from "drizzle-orm";

const router: IRouter = Router();

type AuditRow = {
  entity: string;
  id: number;
  slug: string;
  title: string;
  issues: string[];
};

function auditOne(opts: {
  entity: string;
  id: number;
  slug: string;
  title: string;
  description?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogImage?: string | null;
  isPublished?: boolean | null;
}): AuditRow | null {
  const issues: string[] = [];
  const t = opts.metaTitle || opts.title || "";
  const d = opts.metaDescription || opts.description || "";
  if (!t) issues.push("missing_title");
  else if (t.length < 30) issues.push("title_too_short");
  else if (t.length > 60) issues.push("title_too_long");
  if (!d) issues.push("missing_description");
  else if (d.length < 70) issues.push("description_too_short");
  else if (d.length > 160) issues.push("description_too_long");
  if (!opts.ogImage) issues.push("missing_og_image");
  if (opts.isPublished === false) issues.push("unpublished");
  if (issues.length === 0) return null;
  return { entity: opts.entity, id: opts.id, slug: opts.slug, title: opts.title, issues };
}

router.get("/", async (_req, res) => {
  const [leadCount] = await db.select({ count: sql<number>`count(*)::int` }).from(leads);
  const [newLeadCount] = await db.select({ count: sql<number>`count(*)::int` }).from(leads).where(sql`status = 'new'`);
  const [blogCount] = await db.select({ count: sql<number>`count(*)::int` }).from(blogPosts);
  const [pageCount] = await db.select({ count: sql<number>`count(*)::int` }).from(pages);
  const [testimonialCount] = await db.select({ count: sql<number>`count(*)::int` }).from(testimonials);
  const [faqCount] = await db.select({ count: sql<number>`count(*)::int` }).from(faqs);
  const [serviceCount] = await db.select({ count: sql<number>`count(*)::int` }).from(cmsPages).where(sql`kind = 'service'`);
  const [industryCount] = await db.select({ count: sql<number>`count(*)::int` }).from(cmsPages).where(sql`kind = 'industry'`);
  const [trendingCount] = await db.select({ count: sql<number>`count(*)::int` }).from(cmsPages).where(sql`kind = 'trending'`);
  const [hireCount] = await db.select({ count: sql<number>`count(*)::int` }).from(cmsPages).where(sql`kind = 'hire'`);
  const [mediaCount] = await db.select({ count: sql<number>`count(*)::int` }).from(mediaAssets);
  const [scheduledBlogCount] = await db
    .select({ count: sql<number>`count(*)::int` }).from(blogPosts)
    .where(sql`scheduled_at IS NOT NULL AND scheduled_at > now()`);

  // ---------- Recent activity (multi-entity, real edits) ----------
  const [recentLeads, recentBlogs, recentCms, recentPages] = await Promise.all([
    db.select({ id: leads.id, type: sql<string>`'lead'`, title: leads.subject, at: leads.createdAt })
      .from(leads).orderBy(desc(leads.createdAt)).limit(5),
    db.select({ id: blogPosts.id, type: sql<string>`'blog'`, title: blogPosts.title, at: blogPosts.updatedAt })
      .from(blogPosts).orderBy(desc(blogPosts.updatedAt)).limit(5),
    db.select({ id: cmsPages.id, type: cmsPages.kind, title: cmsPages.title, at: cmsPages.updatedAt })
      .from(cmsPages).orderBy(desc(cmsPages.updatedAt)).limit(5),
    db.select({ id: pages.id, type: sql<string>`'page'`, title: pages.title, at: pages.updatedAt })
      .from(pages).orderBy(desc(pages.updatedAt)).limit(5),
  ]);
  const recentActivity = [...recentLeads, ...recentBlogs, ...recentCms, ...recentPages]
    .sort((a, b) => new Date(b.at as unknown as string).getTime() - new Date(a.at as unknown as string).getTime())
    .slice(0, 12);

  // ---------- Full SEO audit across every routable entity ----------
  const [allCms, allBlogs, allPages, allOverrides] = await Promise.all([
    db.select().from(cmsPages),
    db.select().from(blogPosts),
    db.select().from(pages),
    db.select().from(seoOverrides),
  ]);
  const findings: AuditRow[] = [];
  for (const r of allCms) {
    const hit = auditOne({
      entity: r.kind, id: r.id, slug: r.slug, title: r.title,
      description: r.description, metaTitle: r.metaTitle, metaDescription: r.metaDescription,
      ogImage: r.ogImage, isPublished: r.isPublished,
    });
    if (hit) findings.push(hit);
  }
  for (const r of allBlogs) {
    const hit = auditOne({
      entity: "blog", id: r.id, slug: r.slug, title: r.title,
      description: r.excerpt, metaTitle: r.metaTitle, metaDescription: r.metaDescription,
      ogImage: r.ogImage, isPublished: r.isPublished,
    });
    if (hit) findings.push(hit);
  }
  for (const r of allPages) {
    const hit = auditOne({
      entity: "page", id: r.id, slug: r.slug, title: r.title,
      description: null, metaTitle: r.metaTitle, metaDescription: r.metaDescription,
      ogImage: r.ogImage, isPublished: r.isPublished,
    });
    if (hit) findings.push(hit);
  }
  const audit = {
    overridesCount: allOverrides.length,
    auditedEntities: allCms.length + allBlogs.length + allPages.length,
    issuesCount: findings.length,
    missingTitle: findings.filter((f) => f.issues.includes("missing_title")).length,
    missingDescription: findings.filter((f) => f.issues.includes("missing_description")).length,
    titleLength: findings.filter((f) => f.issues.includes("title_too_short") || f.issues.includes("title_too_long")).length,
    descriptionLength: findings.filter((f) => f.issues.includes("description_too_short") || f.issues.includes("description_too_long")).length,
    missingOgImage: findings.filter((f) => f.issues.includes("missing_og_image")).length,
    noindexOverrides: allOverrides.filter((r) => r.noindex).length,
    findings: findings.slice(0, 50),
  };

  res.json({
    counts: {
      leads: leadCount.count, newLeads: newLeadCount.count,
      blogs: blogCount.count, scheduledBlogs: scheduledBlogCount.count,
      pages: pageCount.count, testimonials: testimonialCount.count, faqs: faqCount.count,
      services: serviceCount.count, industries: industryCount.count,
      trending: trendingCount.count, hire: hireCount.count, media: mediaCount.count,
    },
    audit,
    recentLeads,
    recentActivity,
  });
});

export default router;
