import { Router, type IRouter } from "express";
import { db, crmSettings } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { testCrmWebhook } from "../../lib/crm";
import { requireSuperAdmin } from "../../lib/auth";

const router: IRouter = Router();

// CRM settings include secrets (authHeader); restrict the entire module to
// super_admin so editor/viewer roles can never read or modify them.
router.use(requireSuperAdmin);

router.get("/", async (_req, res) => {
  const [row] = await db.select().from(crmSettings).limit(1);
  res.json({ settings: row || null });
});

const upsertSchema = z.object({
  enabled: z.boolean(),
  webhookUrl: z.string().max(2000).default(""),
  authHeader: z.string().max(2000).optional().default(""),
  customHeaders: z.record(z.string(), z.string()).optional(),
  retryCount: z.number().int().min(0).max(5).default(2),
});

router.put("/", async (req, res) => {
  const parsed = upsertSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input", details: parsed.error.flatten() });
    return;
  }
  const [existing] = await db.select().from(crmSettings).limit(1);
  if (existing) {
    const [row] = await db.update(crmSettings).set({ ...parsed.data, updatedAt: new Date() }).where(eq(crmSettings.id, existing.id)).returning();
    res.json({ settings: row });
  } else {
    const [row] = await db.insert(crmSettings).values(parsed.data).returning();
    res.status(201).json({ settings: row });
  }
});

router.post("/test", async (_req, res) => {
  const result = await testCrmWebhook();
  res.json(result);
});

export default router;
