import { Router, type IRouter } from "express";
import { db, blogCategories, blogTags, insertBlogCategorySchema, insertBlogTagSchema } from "@workspace/db";
import { eq, asc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/categories", async (_req, res) => {
  const rows = await db.select().from(blogCategories).orderBy(asc(blogCategories.sortOrder), asc(blogCategories.name));
  res.json({ categories: rows });
});

router.post("/categories", async (req, res) => {
  const parsed = insertBlogCategorySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  try {
    const [row] = await db.insert(blogCategories).values(parsed.data).returning();
    res.status(201).json({ category: row });
  } catch (err) {
    res.status(409).json({ error: "conflict", message: (err as Error).message });
  }
});

router.patch("/categories/:id", async (req, res) => {
  const parsed = insertBlogCategorySchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db
    .update(blogCategories)
    .set(parsed.data)
    .where(eq(blogCategories.id, Number(req.params.id)))
    .returning();
  res.json({ category: row });
});

router.delete("/categories/:id", async (req, res) => {
  await db.delete(blogCategories).where(eq(blogCategories.id, Number(req.params.id)));
  res.json({ ok: true });
});

router.get("/tags", async (_req, res) => {
  const rows = await db.select().from(blogTags).orderBy(asc(blogTags.name));
  res.json({ tags: rows });
});

router.post("/tags", async (req, res) => {
  const parsed = insertBlogTagSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  try {
    const [row] = await db.insert(blogTags).values(parsed.data).returning();
    res.status(201).json({ tag: row });
  } catch (err) {
    res.status(409).json({ error: "conflict", message: (err as Error).message });
  }
});

router.patch("/tags/:id", async (req, res) => {
  const parsed = insertBlogTagSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.update(blogTags).set(parsed.data).where(eq(blogTags.id, Number(req.params.id))).returning();
  res.json({ tag: row });
});

router.delete("/tags/:id", async (req, res) => {
  await db.delete(blogTags).where(eq(blogTags.id, Number(req.params.id)));
  res.json({ ok: true });
});

export default router;
