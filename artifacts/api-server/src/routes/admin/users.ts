import { Router, type IRouter } from "express";
import { db, adminUsers } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { z } from "zod";
import { hashPassword, requireSuperAdmin, invalidateAdminCache } from "../../lib/auth";
import type { Request } from "express";

const router: IRouter = Router();
type AuthedReq = Request & { admin?: { sub: number; email: string; role: string } };

router.get("/", requireSuperAdmin, async (_req, res) => {
  const rows = await db.select({
    id: adminUsers.id,
    email: adminUsers.email,
    name: adminUsers.name,
    role: adminUsers.role,
    isActive: adminUsers.isActive,
    lastLoginAt: adminUsers.lastLoginAt,
    createdAt: adminUsers.createdAt,
  }).from(adminUsers).orderBy(desc(adminUsers.createdAt));
  res.json({ users: rows });
});

const createSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(200),
  password: z.string().min(8),
  role: z.enum(["editor", "viewer"]).default("editor"),
});

router.post("/", requireSuperAdmin, async (req, res) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const passwordHash = await hashPassword(parsed.data.password);
  try {
    const [row] = await db.insert(adminUsers).values({
      email: parsed.data.email.toLowerCase(),
      name: parsed.data.name,
      passwordHash,
      role: parsed.data.role,
      isActive: true,
    }).returning({
      id: adminUsers.id,
      email: adminUsers.email,
      name: adminUsers.name,
      role: adminUsers.role,
      isActive: adminUsers.isActive,
    });
    res.status(201).json({ user: row });
  } catch (err) {
    res.status(409).json({ error: "conflict", message: (err as Error).message });
  }
});

const updateSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  role: z.enum(["editor", "viewer", "super_admin"]).optional(),
  isActive: z.boolean().optional(),
  password: z.string().min(8).optional(),
});

router.patch("/:id", requireSuperAdmin, async (req, res) => {
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const updates: Record<string, unknown> = { updatedAt: new Date() };
  if (parsed.data.name !== undefined) updates.name = parsed.data.name;
  if (parsed.data.role !== undefined) updates.role = parsed.data.role;
  if (parsed.data.isActive !== undefined) updates.isActive = parsed.data.isActive;
  if (parsed.data.password) updates.passwordHash = await hashPassword(parsed.data.password);
  const id = Number(req.params.id);
  const [row] = await db.update(adminUsers).set(updates).where(eq(adminUsers.id, id)).returning({
    id: adminUsers.id, email: adminUsers.email, name: adminUsers.name, role: adminUsers.role, isActive: adminUsers.isActive,
  });
  invalidateAdminCache(id);
  res.json({ user: row });
});

router.delete("/:id", requireSuperAdmin, async (req: AuthedReq, res) => {
  const id = Number(req.params.id);
  if (id === req.admin?.sub) {
    res.status(400).json({ error: "cannot_delete_self" });
    return;
  }
  await db.delete(adminUsers).where(eq(adminUsers.id, id));
  invalidateAdminCache(id);
  res.json({ ok: true });
});

export default router;
