import { Router, type IRouter } from "express";
import { db, navMenus } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(navMenus);
  res.json({ menus: rows });
});

router.get("/:location", async (req, res) => {
  const [row] = await db.select().from(navMenus).where(eq(navMenus.location, req.params.location)).limit(1);
  res.json({ menu: row || null });
});

const upsertSchema = z.object({
  location: z.string().min(1).max(64),
  items: z.array(z.any()),
});

router.put("/", async (req, res) => {
  const parsed = upsertSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.insert(navMenus).values({
    location: parsed.data.location,
    items: parsed.data.items,
  }).onConflictDoUpdate({
    target: navMenus.location,
    set: { items: parsed.data.items, updatedAt: new Date() },
  }).returning();
  res.json({ menu: row });
});

export default router;
