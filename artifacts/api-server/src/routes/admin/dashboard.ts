import { Router, type IRouter } from "express";
import { db, leads, blogPosts, pages, testimonials, faqs } from "@workspace/db";
import { sql, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const [leadCount] = await db.select({ count: sql<number>`count(*)::int` }).from(leads);
  const [newLeadCount] = await db.select({ count: sql<number>`count(*)::int` }).from(leads).where(sql`status = 'new'`);
  const [blogCount] = await db.select({ count: sql<number>`count(*)::int` }).from(blogPosts);
  const [pageCount] = await db.select({ count: sql<number>`count(*)::int` }).from(pages);
  const [testimonialCount] = await db.select({ count: sql<number>`count(*)::int` }).from(testimonials);
  const [faqCount] = await db.select({ count: sql<number>`count(*)::int` }).from(faqs);
  const recentLeads = await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(5);
  res.json({
    counts: {
      leads: leadCount.count,
      newLeads: newLeadCount.count,
      blogs: blogCount.count,
      pages: pageCount.count,
      testimonials: testimonialCount.count,
      faqs: faqCount.count,
    },
    recentLeads,
  });
});

export default router;
