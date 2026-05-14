import { Router, type IRouter } from "express";
import { db, faqs, insertFaqSchema } from "@workspace/db";
import { eq, asc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(faqs).orderBy(asc(faqs.sortOrder), asc(faqs.id));
  res.json({ faqs: rows });
});

router.post("/", async (req, res) => {
  const parsed = insertFaqSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.insert(faqs).values(parsed.data).returning();
  res.status(201).json({ faq: row });
});

router.patch("/:id", async (req, res) => {
  const parsed = insertFaqSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.update(faqs).set({ ...parsed.data, updatedAt: new Date() }).where(eq(faqs.id, Number(req.params.id))).returning();
  res.json({ faq: row });
});

router.delete("/:id", async (req, res) => {
  await db.delete(faqs).where(eq(faqs.id, Number(req.params.id)));
  res.json({ ok: true });
});

export default router;
