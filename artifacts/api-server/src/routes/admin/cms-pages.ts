import { Router, type IRouter } from "express";
import { db, cmsPages, insertCmsPageSchema } from "@workspace/db";
import { eq, and, asc, desc } from "drizzle-orm";
import { snapshotRevision } from "../../lib/revisions";
import { cleanString } from "../../lib/sanitize";
import { signPreviewToken } from "../../lib/preview";

const router: IRouter = Router();

const KINDS = new Set(["service", "industry", "trending", "hire"]);

function assertKind(req: { params: { kind: string } }): string | null {
  return KINDS.has(req.params.kind) ? req.params.kind : null;
}

// Strip HTML from short text fields so editors can't accidentally inject
// markup into title/h1/meta. Body fields (intro/sections/faqs) are JSON
// and rendered structurally — no HTML escape needed.
function sanitizePageInput<T extends Record<string, unknown>>(input: T): T {
  const out: Record<string, unknown> = { ...input };
  for (const k of ["title", "h1", "metaTitle"]) if (typeof out[k] === "string") out[k] = cleanString(out[k], 300);
  for (const k of ["description", "metaDescription"]) if (typeof out[k] === "string") out[k] = cleanString(out[k], 600);
  return out as T;
}

router.get("/:kind", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) { res.status(404).json({ error: "unknown_kind" }); return; }
  const rows = await db
    .select({
      id: cmsPages.id, kind: cmsPages.kind, slug: cmsPages.slug, title: cmsPages.title,
      isPublished: cmsPages.isPublished, source: cmsPages.source, sortOrder: cmsPages.sortOrder, updatedAt: cmsPages.updatedAt,
    })
    .from(cmsPages).where(eq(cmsPages.kind, kind))
    .orderBy(asc(cmsPages.sortOrder), desc(cmsPages.updatedAt));
  res.json({ pages: rows });
});

router.get("/:kind/:id", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) { res.status(404).json({ error: "unknown_kind" }); return; }
  const [row] = await db.select().from(cmsPages)
    .where(and(eq(cmsPages.kind, kind), eq(cmsPages.id, Number(req.params.id)))).limit(1);
  if (!row) { res.status(404).json({ error: "not_found" }); return; }
  // Provide a draft-preview URL editors can paste into a fresh tab to see
  // unpublished or future-scheduled pages without authenticating.
  const previewToken = signPreviewToken("cms_page", `${row.kind}:${row.slug}`);
  res.json({ page: row, previewToken });
});

router.post("/:kind", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) { res.status(404).json({ error: "unknown_kind" }); return; }
  const parsed = insertCmsPageSchema.safeParse(sanitizePageInput({ ...req.body, kind }));
  if (!parsed.success) { res.status(400).json({ error: "invalid_input", details: parsed.error.flatten() }); return; }
  try {
    const [row] = await db.insert(cmsPages).values({ ...parsed.data, kind }).returning();
    res.status(201).json({ page: row });
  } catch (err) {
    res.status(409).json({ error: "conflict", message: (err as Error).message });
  }
});

router.patch("/:kind/:id", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) { res.status(404).json({ error: "unknown_kind" }); return; }
  const id = Number(req.params.id);
  const [prev] = await db.select().from(cmsPages)
    .where(and(eq(cmsPages.kind, kind), eq(cmsPages.id, id))).limit(1);
  if (!prev) { res.status(404).json({ error: "not_found" }); return; }
  const parsed = insertCmsPageSchema.partial().safeParse(sanitizePageInput(req.body));
  if (!parsed.success) { res.status(400).json({ error: "invalid_input" }); return; }
  // Snapshot the existing row to revisions BEFORE we overwrite it.
  const editorEmail = (req as unknown as { admin?: { email: string } }).admin?.email || "";
  await snapshotRevision("cms_page", id, prev, editorEmail, "auto-snapshot before edit");
  const update = { ...parsed.data, kind, updatedAt: new Date() };
  const [row] = await db.update(cmsPages).set(update)
    .where(and(eq(cmsPages.kind, kind), eq(cmsPages.id, id))).returning();
  // Always include a fresh preview token; the editor will only surface it
  // when the row is unpublished or scheduled in the future.
  const previewToken = signPreviewToken("cms_page", `${row.kind}:${row.slug}`);
  res.json({ page: row, previewToken });
});

router.delete("/:kind/:id", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) { res.status(404).json({ error: "unknown_kind" }); return; }
  const id = Number(req.params.id);
  const [prev] = await db.select().from(cmsPages)
    .where(and(eq(cmsPages.kind, kind), eq(cmsPages.id, id))).limit(1);
  if (prev) await snapshotRevision("cms_page", id, prev, "", "deleted");
  await db.delete(cmsPages).where(and(eq(cmsPages.kind, kind), eq(cmsPages.id, id)));
  res.json({ ok: true });
});

export default router;
