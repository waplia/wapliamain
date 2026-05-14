import { Router, type IRouter } from "express";
import { db, leads, crmSyncLogs } from "@workspace/db";
import { eq, desc, sql } from "drizzle-orm";
import { z } from "zod";
import { pushLeadToCrm } from "../../lib/crm";

const router: IRouter = Router();

// Static / underscore routes are declared BEFORE the dynamic `/:id` routes so
// they aren't captured by the param matcher.
router.get("/_/export.csv", async (_req, res) => {
  const rows = await db.select().from(leads).orderBy(desc(leads.createdAt));
  const headers = [
    "id","createdAt","status","name","email","phone","company","website","subject","service","budget","source","pagePath","message","notes",
  ];
  const escape = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""').replace(/\r?\n/g, " ")}"`;
  const csv = [headers.join(",")].concat(
    rows.map((r) => headers.map((h) => escape((r as unknown as Record<string, unknown>)[h])).join(",")),
  ).join("\n");
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", `attachment; filename="leads-${new Date().toISOString().slice(0,10)}.csv"`);
  res.send(csv);
});

router.get("/_/stats", async (_req, res) => {
  const counts = await db
    .select({ status: leads.status, count: sql<number>`count(*)::int` })
    .from(leads)
    .groupBy(leads.status);
  res.json({ counts });
});

router.get("/", async (req, res) => {
  const status = String(req.query.status || "");
  const q = String(req.query.q || "").trim().toLowerCase();
  const limit = Math.min(Number(req.query.limit) || 100, 500);
  let query = db.select().from(leads).orderBy(desc(leads.createdAt)).limit(limit);
  if (status) {
    query = db.select().from(leads).where(eq(leads.status, status)).orderBy(desc(leads.createdAt)).limit(limit) as typeof query;
  }
  const rows = await query;
  const filtered = q
    ? rows.filter((r) =>
        [r.name, r.email, r.company, r.subject, r.message]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(q)),
      )
    : rows;
  res.json({ leads: filtered });
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [lead] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  if (!lead) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  const logs = await db.select().from(crmSyncLogs).where(eq(crmSyncLogs.leadId, id)).orderBy(desc(crmSyncLogs.createdAt));
  res.json({ lead, crmLogs: logs });
});

const updateSchema = z.object({
  status: z.enum(["new", "contacted", "qualified", "won", "lost", "spam"]).optional(),
  notes: z.string().max(10000).optional(),
});

router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const [updated] = await db.update(leads).set({ ...parsed.data, updatedAt: new Date() }).where(eq(leads.id, id)).returning();
  res.json({ lead: updated });
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(leads).where(eq(leads.id, id));
  res.json({ ok: true });
});

router.post("/:id/resync", async (req, res) => {
  const id = Number(req.params.id);
  await pushLeadToCrm(id);
  res.json({ ok: true });
});

export default router;
