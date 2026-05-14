import { Router, type IRouter } from "express";
import { db, pages, insertPageSchema } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(pages).orderBy(desc(pages.updatedAt));
  res.json({ pages: rows });
});

router.get("/:id", async (req, res) => {
  const [row] = await db.select().from(pages).where(eq(pages.id, Number(req.params.id))).limit(1);
  if (!row) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ page: row });
});

router.post("/", async (req, res) => {
  const parsed = insertPageSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input", details: parsed.error.flatten() });
    return;
  }
  try {
    const [row] = await db.insert(pages).values(parsed.data).returning();
    res.status(201).json({ page: row });
  } catch (err) {
    res.status(409).json({ error: "conflict", message: (err as Error).message });
  }
});

router.patch("/:id", async (req, res) => {
  const parsed = insertPageSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.update(pages).set({ ...parsed.data, updatedAt: new Date() }).where(eq(pages.id, Number(req.params.id))).returning();
  res.json({ page: row });
});

router.delete("/:id", async (req, res) => {
  await db.delete(pages).where(eq(pages.id, Number(req.params.id)));
  res.json({ ok: true });
});

export default router;
