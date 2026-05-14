import { db, contentRevisions } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";

export type RevisionEntity = "cms_page" | "blog_post" | "page";

export async function snapshotRevision(
  entity: RevisionEntity,
  entityId: number,
  snapshot: unknown,
  editorEmail = "",
  note = "",
): Promise<void> {
  await db.insert(contentRevisions).values({
    entity,
    entityId,
    snapshot: snapshot as object,
    editorEmail,
    note,
  });
  // Trim to last 20 revisions per entity to bound storage. Cheap because
  // the index is on (entity, entityId, createdAt).
  const rows = await db
    .select({ id: contentRevisions.id })
    .from(contentRevisions)
    .where(and(eq(contentRevisions.entity, entity), eq(contentRevisions.entityId, entityId)))
    .orderBy(desc(contentRevisions.createdAt))
    .limit(50);
  if (rows.length > 20) {
    const idsToKeep = new Set(rows.slice(0, 20).map((r) => r.id));
    const idsToDrop = rows.filter((r) => !idsToKeep.has(r.id)).map((r) => r.id);
    for (const id of idsToDrop) await db.delete(contentRevisions).where(eq(contentRevisions.id, id));
  }
}

export async function listRevisions(entity: RevisionEntity, entityId: number, limit = 20) {
  return db
    .select()
    .from(contentRevisions)
    .where(and(eq(contentRevisions.entity, entity), eq(contentRevisions.entityId, entityId)))
    .orderBy(desc(contentRevisions.createdAt))
    .limit(limit);
}

export async function getRevision(id: number) {
  const [row] = await db.select().from(contentRevisions).where(eq(contentRevisions.id, id)).limit(1);
  return row;
}
