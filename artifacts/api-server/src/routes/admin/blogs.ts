import { Router, type IRouter } from "express";
import { db, blogPosts, insertBlogPostSchema } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(blogPosts).orderBy(desc(blogPosts.publishedAt));
  res.json({ blogs: rows });
});

router.get("/:id", async (req, res) => {
  const [row] = await db.select().from(blogPosts).where(eq(blogPosts.id, Number(req.params.id))).limit(1);
  if (!row) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ blog: row });
});

router.post("/", async (req, res) => {
  const parsed = insertBlogPostSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input", details: parsed.error.flatten() });
    return;
  }
  try {
    const [row] = await db.insert(blogPosts).values(parsed.data).returning();
    res.status(201).json({ blog: row });
  } catch (err) {
    res.status(409).json({ error: "conflict", message: (err as Error).message });
  }
});

router.patch("/:id", async (req, res) => {
  const parsed = insertBlogPostSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.update(blogPosts).set({ ...parsed.data, updatedAt: new Date() }).where(eq(blogPosts.id, Number(req.params.id))).returning();
  res.json({ blog: row });
});

router.delete("/:id", async (req, res) => {
  await db.delete(blogPosts).where(eq(blogPosts.id, Number(req.params.id)));
  res.json({ ok: true });
});

export default router;
