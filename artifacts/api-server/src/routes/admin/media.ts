import { Router, type IRouter } from "express";
import { db, mediaAssets } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { z } from "zod";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(mediaAssets).orderBy(desc(mediaAssets.createdAt));
  res.json({ media: rows });
});

const createSchema = z.object({
  filename: z.string().min(1).max(300),
  url: z.string().min(1),
  mimeType: z.string().max(120).optional().default(""),
  sizeBytes: z.number().int().nonnegative().optional().default(0),
  altText: z.string().max(300).optional().default(""),
});

router.post("/", async (req, res) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.insert(mediaAssets).values(parsed.data).returning();
  res.status(201).json({ asset: row });
});

router.patch("/:id", async (req, res) => {
  const schema = z.object({ altText: z.string().max(300).optional() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.update(mediaAssets).set(parsed.data).where(eq(mediaAssets.id, Number(req.params.id))).returning();
  res.json({ asset: row });
});

router.delete("/:id", async (req, res) => {
  await db.delete(mediaAssets).where(eq(mediaAssets.id, Number(req.params.id)));
  res.json({ ok: true });
});

export default router;
