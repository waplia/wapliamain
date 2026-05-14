import { Router, type IRouter } from "express";
import { db, seoOverrides, insertSeoOverrideSchema } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(seoOverrides).orderBy(desc(seoOverrides.updatedAt));
  res.json({ overrides: rows });
});

router.post("/", async (req, res) => {
  const parsed = insertSeoOverrideSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.insert(seoOverrides).values(parsed.data).onConflictDoUpdate({
    target: seoOverrides.path,
    set: { ...parsed.data, updatedAt: new Date() },
  }).returning();
  res.json({ override: row });
});

router.patch("/:id", async (req, res) => {
  const parsed = insertSeoOverrideSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.update(seoOverrides).set({ ...parsed.data, updatedAt: new Date() }).where(eq(seoOverrides.id, Number(req.params.id))).returning();
  res.json({ override: row });
});

router.delete("/:id", async (req, res) => {
  await db.delete(seoOverrides).where(eq(seoOverrides.id, Number(req.params.id)));
  res.json({ ok: true });
});

export default router;
