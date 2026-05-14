import { Router, type IRouter } from "express";
import { db, testimonials, insertTestimonialSchema } from "@workspace/db";
import { eq, desc, asc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(testimonials).orderBy(asc(testimonials.sortOrder), desc(testimonials.createdAt));
  res.json({ testimonials: rows });
});

router.post("/", async (req, res) => {
  const parsed = insertTestimonialSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.insert(testimonials).values(parsed.data).returning();
  res.status(201).json({ testimonial: row });
});

router.patch("/:id", async (req, res) => {
  const parsed = insertTestimonialSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.update(testimonials).set({ ...parsed.data, updatedAt: new Date() }).where(eq(testimonials.id, Number(req.params.id))).returning();
  res.json({ testimonial: row });
});

router.delete("/:id", async (req, res) => {
  await db.delete(testimonials).where(eq(testimonials.id, Number(req.params.id)));
  res.json({ ok: true });
});

export default router;
