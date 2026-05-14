import { Router, type IRouter } from "express";
import { db, blogPosts, insertBlogPostSchema } from "@workspace/db";
import { eq, desc, inArray } from "drizzle-orm";
import { z } from "zod";
import { snapshotRevision } from "../../lib/revisions";
import { cleanHtml, cleanString } from "../../lib/sanitize";
import { signPreviewToken } from "../../lib/preview";

const router: IRouter = Router();

function sanitizeBlogInput<T extends Record<string, unknown>>(input: T): T {
  const out: Record<string, unknown> = { ...input };
  if (typeof out.content === "string") out.content = cleanHtml(out.content);
  if (typeof out.excerpt === "string") out.excerpt = cleanString(out.excerpt, 600);
  if (typeof out.title === "string") out.title = cleanString(out.title, 300);
  return out as T;
}

router.get("/", async (_req, res) => {
  const rows = await db.select().from(blogPosts).orderBy(desc(blogPosts.publishedAt));
  res.json({ blogs: rows });
});

router.get("/:id", async (req, res) => {
  const [row] = await db.select().from(blogPosts).where(eq(blogPosts.id, Number(req.params.id))).limit(1);
  if (!row) { res.status(404).json({ error: "not_found" }); return; }
  const previewToken = signPreviewToken("blog_post", row.slug);
  res.json({ blog: row, previewToken });
});

router.post("/", async (req, res) => {
  const parsed = insertBlogPostSchema.safeParse(sanitizeBlogInput(req.body));
  if (!parsed.success) { res.status(400).json({ error: "invalid_input", details: parsed.error.flatten() }); return; }
  try {
    const [row] = await db.insert(blogPosts).values(parsed.data).returning();
    res.status(201).json({ blog: row });
  } catch (err) {
    res.status(409).json({ error: "conflict", message: (err as Error).message });
  }
});

router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [prev] = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
  if (!prev) { res.status(404).json({ error: "not_found" }); return; }
  const parsed = insertBlogPostSchema.partial().safeParse(sanitizeBlogInput(req.body));
  if (!parsed.success) { res.status(400).json({ error: "invalid_input" }); return; }
  const editorEmail = (req as unknown as { admin?: { email: string } }).admin?.email || "";
  await snapshotRevision("blog_post", id, prev, editorEmail, "auto-snapshot before edit");
  const [row] = await db.update(blogPosts).set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(blogPosts.id, id)).returning();
  // Always include a fresh preview token so the editor can link to drafts /
  // future-scheduled posts without re-authenticating.
  const previewToken = signPreviewToken("blog_post", row.slug);
  res.json({ blog: row, previewToken });
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [prev] = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
  if (prev) await snapshotRevision("blog_post", id, prev, "", "deleted");
  await db.delete(blogPosts).where(eq(blogPosts.id, id));
  res.json({ ok: true });
});

// Bulk publish / unpublish / delete — used by the admin list view to
// keep large blog catalogs manageable.
const bulkSchema = z.object({
  ids: z.array(z.number().int().positive()).min(1).max(200),
  action: z.enum(["publish", "unpublish", "delete"]),
});
router.post("/bulk", async (req, res) => {
  const parsed = bulkSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "invalid_input" }); return; }
  const { ids, action } = parsed.data;
  if (action === "delete") {
    const prev = await db.select().from(blogPosts).where(inArray(blogPosts.id, ids));
    for (const r of prev) await snapshotRevision("blog_post", r.id, r, "", "bulk-deleted");
    await db.delete(blogPosts).where(inArray(blogPosts.id, ids));
  } else {
    await db.update(blogPosts)
      .set({ isPublished: action === "publish", updatedAt: new Date() })
      .where(inArray(blogPosts.id, ids));
  }
  res.json({ ok: true, count: ids.length });
});

export default router;
