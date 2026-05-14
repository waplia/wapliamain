import { Router, type IRouter } from "express";
import { db, blogPosts } from "@workspace/db";
import { eq, desc, and, or, isNull, sql } from "drizzle-orm";

const router: IRouter = Router();

// Hide a post from the public site until its `scheduledAt` (if any) has
// passed. Future-dated drafts must be invisible on /api/blogs and
// /api/blogs/:slug, otherwise scheduling has no effect.
const notFutureScheduled = or(isNull(blogPosts.scheduledAt), sql`${blogPosts.scheduledAt} <= now()`);

router.get("/", async (_req, res) => {
  const rows = await db
    .select({
      id: blogPosts.id,
      slug: blogPosts.slug,
      title: blogPosts.title,
      excerpt: blogPosts.excerpt,
      coverImage: blogPosts.coverImage,
      category: blogPosts.category,
      tags: blogPosts.tags,
      author: blogPosts.author,
      publishedAt: blogPosts.publishedAt,
      readingMinutes: blogPosts.readingMinutes,
    })
    .from(blogPosts)
    .where(and(eq(blogPosts.isPublished, true), notFutureScheduled))
    .orderBy(desc(blogPosts.publishedAt));
  res.setHeader("Cache-Control", "public, max-age=60");
  res.json({ blogs: rows });
});

router.get("/:slug", async (req, res) => {
  const [row] = await db
    .select()
    .from(blogPosts)
    .where(and(eq(blogPosts.slug, req.params.slug), eq(blogPosts.isPublished, true), notFutureScheduled))
    .limit(1);
  if (!row) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.setHeader("Cache-Control", "public, max-age=60");
  res.json({ blog: row });
});

export default router;
