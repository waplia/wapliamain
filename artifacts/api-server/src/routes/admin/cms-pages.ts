import { Router, type IRouter } from "express";
import { db, cmsPages, insertCmsPageSchema } from "@workspace/db";
import { eq, and, asc, desc } from "drizzle-orm";

const router: IRouter = Router();

const KINDS = new Set(["service", "industry", "trending", "hire"]);

function assertKind(req: { params: { kind: string } }): string | null {
  const kind = req.params.kind;
  return KINDS.has(kind) ? kind : null;
}

router.get("/:kind", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) {
    res.status(404).json({ error: "unknown_kind" });
    return;
  }
  const rows = await db
    .select({
      id: cmsPages.id,
      kind: cmsPages.kind,
      slug: cmsPages.slug,
      title: cmsPages.title,
      isPublished: cmsPages.isPublished,
      source: cmsPages.source,
      sortOrder: cmsPages.sortOrder,
      updatedAt: cmsPages.updatedAt,
    })
    .from(cmsPages)
    .where(eq(cmsPages.kind, kind))
    .orderBy(asc(cmsPages.sortOrder), desc(cmsPages.updatedAt));
  res.json({ pages: rows });
});

router.get("/:kind/:id", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) {
    res.status(404).json({ error: "unknown_kind" });
    return;
  }
  const [row] = await db
    .select()
    .from(cmsPages)
    .where(and(eq(cmsPages.kind, kind), eq(cmsPages.id, Number(req.params.id))))
    .limit(1);
  if (!row) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ page: row });
});

router.post("/:kind", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) {
    res.status(404).json({ error: "unknown_kind" });
    return;
  }
  const parsed = insertCmsPageSchema.safeParse({ ...req.body, kind });
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input", details: parsed.error.flatten() });
    return;
  }
  try {
    const [row] = await db.insert(cmsPages).values({ ...parsed.data, kind }).returning();
    res.status(201).json({ page: row });
  } catch (err) {
    res.status(409).json({ error: "conflict", message: (err as Error).message });
  }
});

router.patch("/:kind/:id", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) {
    res.status(404).json({ error: "unknown_kind" });
    return;
  }
  const parsed = insertCmsPageSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  // Never let kind change via PATCH; everything else is editable.
  const update = { ...parsed.data, kind, updatedAt: new Date() };
  const [row] = await db
    .update(cmsPages)
    .set(update)
    .where(and(eq(cmsPages.kind, kind), eq(cmsPages.id, Number(req.params.id))))
    .returning();
  if (!row) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ page: row });
});

router.delete("/:kind/:id", async (req, res) => {
  const kind = assertKind(req as { params: { kind: string } });
  if (!kind) {
    res.status(404).json({ error: "unknown_kind" });
    return;
  }
  await db.delete(cmsPages).where(and(eq(cmsPages.kind, kind), eq(cmsPages.id, Number(req.params.id))));
  res.json({ ok: true });
});

export default router;
