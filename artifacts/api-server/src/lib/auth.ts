import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db, adminUsers } from "@workspace/db";
import { eq } from "drizzle-orm";
import type { Request, Response, NextFunction } from "express";

const SECRET = process.env.ADMIN_JWT_SECRET || "";
if (!SECRET) {
  throw new Error("ADMIN_JWT_SECRET is required");
}
const COOKIE_NAME = "waplia_admin";
const ONE_WEEK = 7 * 24 * 60 * 60 * 1000;

export interface AdminClaims {
  sub: number;
  email: string;
  role: string;
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function signToken(claims: AdminClaims): string {
  return jwt.sign(claims, SECRET, { expiresIn: "7d" });
}

export function setAuthCookie(res: Response, token: string) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: ONE_WEEK,
    path: "/",
  });
}

export function clearAuthCookie(res: Response) {
  res.clearCookie(COOKIE_NAME, { path: "/" });
}

export function readToken(req: Request): AdminClaims | null {
  const raw = (req as Request & { cookies?: Record<string, string> }).cookies?.[COOKIE_NAME];
  if (!raw) return null;
  try {
    return jwt.verify(raw, SECRET) as unknown as AdminClaims;
  } catch {
    return null;
  }
}

// Tiny per-process cache so we don't re-query on every request, but still
// catch deactivation / role changes within ~30 seconds.
const userCache = new Map<number, { user: { id: number; email: string; role: string; isActive: boolean }; expiresAt: number }>();
const CACHE_MS = 30 * 1000;

async function loadCurrentAdmin(id: number) {
  const cached = userCache.get(id);
  if (cached && cached.expiresAt > Date.now()) return cached.user;
  const [row] = await db
    .select({ id: adminUsers.id, email: adminUsers.email, role: adminUsers.role, isActive: adminUsers.isActive })
    .from(adminUsers)
    .where(eq(adminUsers.id, id))
    .limit(1);
  if (!row) {
    userCache.delete(id);
    return null;
  }
  userCache.set(id, { user: row, expiresAt: Date.now() + CACHE_MS });
  return row;
}

export function invalidateAdminCache(id?: number) {
  if (id == null) userCache.clear();
  else userCache.delete(id);
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const claims = readToken(req);
  if (!claims) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  const current = await loadCurrentAdmin(claims.sub);
  if (!current || !current.isActive) {
    clearAuthCookie(res);
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  // Use the *current* role from the DB so demotions / promotions take effect
  // without forcing the user to re-login.
  (req as Request & { admin?: AdminClaims }).admin = {
    sub: current.id,
    email: current.email,
    role: current.role,
  };
  next();
}

// Allow-list writer authorization: only `editor` and `super_admin` may
// perform mutating requests. Any other role (viewer, or unknown/legacy
// values) is read-only.
const WRITER_ROLES = new Set(["editor", "super_admin"]);
export function requireWriter(req: Request, res: Response, next: NextFunction) {
  const admin = (req as Request & { admin?: AdminClaims }).admin;
  if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") return next();
  if (!admin || !WRITER_ROLES.has(admin.role)) {
    res.status(403).json({ error: "read_only" });
    return;
  }
  next();
}

export function requireSuperAdmin(req: Request, res: Response, next: NextFunction) {
  const admin = (req as Request & { admin?: AdminClaims }).admin;
  if (!admin || admin.role !== "super_admin") {
    res.status(403).json({ error: "forbidden" });
    return;
  }
  next();
}
