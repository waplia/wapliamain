import { Router, type IRouter } from "express";
import { db, adminUsers } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod";
import {
  clearAuthCookie,
  hashPassword,
  readToken,
  requireAdmin,
  setAuthCookie,
  signToken,
  verifyPassword,
} from "../lib/auth";

const router: IRouter = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input", details: parsed.error.flatten() });
    return;
  }
  const email = parsed.data.email.toLowerCase();
  const [user] = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  if (!user || !user.isActive) {
    res.status(401).json({ error: "invalid_credentials" });
    return;
  }
  const ok = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!ok) {
    res.status(401).json({ error: "invalid_credentials" });
    return;
  }
  await db.update(adminUsers).set({ lastLoginAt: new Date() }).where(eq(adminUsers.id, user.id));
  const token = signToken({ sub: user.id, email: user.email, role: user.role });
  setAuthCookie(res, token);
  res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
});

router.post("/logout", (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get("/me", async (req, res) => {
  const claims = readToken(req);
  if (!claims) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  const [user] = await db.select().from(adminUsers).where(eq(adminUsers.id, claims.sub)).limit(1);
  if (!user || !user.isActive) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
});

router.post("/change-password", requireAdmin, async (req, res) => {
  const schema = z.object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(8),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input" });
    return;
  }
  const claims = readToken(req)!;
  const [user] = await db.select().from(adminUsers).where(eq(adminUsers.id, claims.sub)).limit(1);
  if (!user) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  if (!(await verifyPassword(parsed.data.currentPassword, user.passwordHash))) {
    res.status(401).json({ error: "invalid_password" });
    return;
  }
  const hash = await hashPassword(parsed.data.newPassword);
  await db.update(adminUsers).set({ passwordHash: hash }).where(eq(adminUsers.id, user.id));
  res.json({ ok: true });
});

export default router;
