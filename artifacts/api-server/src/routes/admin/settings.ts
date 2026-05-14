import { Router, type IRouter } from "express";
import { db, siteSettings } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { clearSiteConfigCache } from "../site-config";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(siteSettings);
  const settings: Record<string, unknown> = {};
  for (const r of rows) settings[r.key] = r.value;
  res.json({ settings });
});

const upsertSchema = z.object({
  key: z.string().min(1).max(120),
  value: z.unknown(),
});

router.put("/", async (req, res) => {
  const parsed = upsertSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [row] = await db.insert(siteSettings).values(parsed.data).onConflictDoUpdate({
    target: siteSettings.key,
    set: { value: parsed.data.value, updatedAt: new Date() },
  }).returning();
  clearSiteConfigCache();
  res.json({ setting: row });
});

router.delete("/:key", async (req, res) => {
  await db.delete(siteSettings).where(eq(siteSettings.key, req.params.key));
  clearSiteConfigCache();
  res.json({ ok: true });
});

export default router;
