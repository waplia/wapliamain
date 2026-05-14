import { Router, type IRouter } from "express";
import { db, leads, blogPosts, pages, testimonials, faqs, cmsPages, mediaAssets, seoOverrides } from "@workspace/db";
import { sql, desc } from "drizzle-orm";

const router: IRouter = Router();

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
    .select({ count: sql<number>`count(*)::int` })
    .from(blogPosts)
    .where(sql`scheduled_at IS NOT NULL AND scheduled_at > now()`);

  const recentLeads = await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(5);

  // Lightweight SEO audit summary computed against all overrides.
  const overrideRows = await db.select().from(seoOverrides);
  const audit = {
    overridesCount: overrideRows.length,
    missingTitle: overrideRows.filter((r) => !r.title).length,
    missingDescription: overrideRows.filter((r) => !r.description).length,
    titleTooShort: overrideRows.filter((r) => r.title && r.title.length < 30).length,
    titleTooLong: overrideRows.filter((r) => r.title && r.title.length > 60).length,
    descriptionTooShort: overrideRows.filter((r) => r.description && r.description.length < 70).length,
    descriptionTooLong: overrideRows.filter((r) => r.description && r.description.length > 160).length,
    noindex: overrideRows.filter((r) => r.noindex).length,
    missingCanonical: overrideRows.filter((r) => !r.canonical).length,
  };

  res.json({
    counts: {
      leads: leadCount.count,
      newLeads: newLeadCount.count,
      blogs: blogCount.count,
      scheduledBlogs: scheduledBlogCount.count,
      pages: pageCount.count,
      testimonials: testimonialCount.count,
      faqs: faqCount.count,
      services: serviceCount.count,
      industries: industryCount.count,
      trending: trendingCount.count,
      hire: hireCount.count,
      media: mediaCount.count,
    },
    audit,
    recentLeads,
  });
});

export default router;
