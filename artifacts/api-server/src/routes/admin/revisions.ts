import { Router, type IRouter } from "express";
import { db, cmsPages, blogPosts } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { listRevisions, getRevision, snapshotRevision, type RevisionEntity } from "../../lib/revisions";
import { cleanHtml } from "../../lib/sanitize";

const router: IRouter = Router();

const ENTITIES = new Set<RevisionEntity>(["cms_page", "blog_post", "page"]);

// IMPORTANT: declare the literal `/snapshot/:id` route BEFORE the dynamic
// `/:entity/:id` route — otherwise Express would match `/snapshot/:id` against
// the dynamic handler with `entity='snapshot'` and return `unknown_entity`.
router.get("/snapshot/:id", async (req, res) => {
  const row = await getRevision(Number(req.params.id));
  if (!row) { res.status(404).json({ error: "not_found" }); return; }
  res.json({ revision: row });
});

router.get("/:entity/:id", async (req, res) => {
  const entity = req.params.entity as RevisionEntity;
  if (!ENTITIES.has(entity)) { res.status(404).json({ error: "unknown_entity" }); return; }
  const rows = await listRevisions(entity, Number(req.params.id));
  res.json({ revisions: rows.map((r) => ({ id: r.id, createdAt: r.createdAt, editorEmail: r.editorEmail, note: r.note })) });
});

const restoreSchema = z.object({ revisionId: z.number().int().positive() });
router.post("/:entity/:id/restore", async (req, res) => {
  const entity = req.params.entity as RevisionEntity;
  if (!ENTITIES.has(entity)) { res.status(404).json({ error: "unknown_entity" }); return; }
  const id = Number(req.params.id);
  const parsed = restoreSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "invalid_input" }); return; }
  const rev = await getRevision(parsed.data.revisionId);
  if (!rev || rev.entity !== entity || rev.entityId !== id) { res.status(404).json({ error: "not_found" }); return; }
  const snap = rev.snapshot as Record<string, unknown>;
  const editorEmail = (req as unknown as { admin?: { email: string } }).admin?.email || "";
  if (entity === "cms_page") {
    const [current] = await db.select().from(cmsPages).where(eq(cmsPages.id, id)).limit(1);
    if (current) await snapshotRevision("cms_page", id, current, editorEmail, "before restore");
    const { id: _i, createdAt: _c, ...rest } = snap as { id?: number; createdAt?: unknown };
    await db.update(cmsPages).set({ ...(rest as Record<string, unknown>), updatedAt: new Date() }).where(eq(cmsPages.id, id));
  } else if (entity === "blog_post") {
    const [current] = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
    if (current) await snapshotRevision("blog_post", id, current, editorEmail, "before restore");
    const { id: _i, createdAt: _c, ...rest } = snap as { id?: number; createdAt?: unknown; content?: unknown };
    // Re-sanitize blog HTML on restore so legacy unsafe snapshots can never
    // reintroduce stored XSS even if `cleanHtml` was tightened later.
    const safe = { ...(rest as Record<string, unknown>) };
    if (typeof safe.content === "string") safe.content = cleanHtml(safe.content);
    await db.update(blogPosts).set({ ...safe, updatedAt: new Date() }).where(eq(blogPosts.id, id));
  }
  res.json({ ok: true });
});

export default router;
