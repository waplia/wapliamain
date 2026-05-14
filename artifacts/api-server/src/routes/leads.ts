import { Router, type IRouter } from "express";
import { db, leads, insertLeadSchema } from "@workspace/db";
import { z } from "zod";
import { pushLeadToCrm } from "../lib/crm";
import { logger } from "../lib/logger";

const router: IRouter = Router();

// Tiny in-memory token bucket per client IP. We allow short bursts but cap at
// MAX_HITS submissions per WINDOW_MS, which is plenty for legitimate users
// and stops trivial spam without needing Redis. The map self-prunes lazily.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_HITS = 10;
const rateBuckets = new Map<string, number[]>();
function rateLimit(req: import("express").Request, res: import("express").Response, next: import("express").NextFunction) {
  const ip =
    String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket.remoteAddress ||
    "unknown";
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const hits = (rateBuckets.get(ip) || []).filter((t) => t > cutoff);
  if (hits.length >= RATE_MAX_HITS) {
    res.status(429).json({ error: "rate_limited", retryAfterSec: Math.ceil(RATE_WINDOW_MS / 1000) });
    return;
  }
  hits.push(now);
  rateBuckets.set(ip, hits);
  // Opportunistic cleanup so the map doesn't grow without bound.
  if (rateBuckets.size > 5000) {
    for (const [k, v] of rateBuckets) {
      const fresh = v.filter((t) => t > cutoff);
      if (fresh.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, fresh);
    }
  }
  next();
}

const publicLeadSchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(320),
  phone: z.string().min(1).max(64),
  company: z.string().max(200).optional().default(""),
  website: z.string().max(500).optional().default(""),
  subject: z.string().max(300).optional().default(""),
  service: z.string().max(120).optional().default(""),
  budget: z.string().max(64).optional().default(""),
  message: z.string().min(1).max(10000),
  source: z.string().max(64).optional().default("contact-form"),
  pagePath: z.string().max(500).optional().default(""),
  // Honeypot field — must be empty
  website_url: z.string().max(0).optional(),
});

router.post("/", rateLimit, async (req, res) => {
  const parsed = publicLeadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_input", details: parsed.error.flatten() });
    return;
  }
  const { website_url: _hp, ...data } = parsed.data;
  const referrer = String(req.headers["referer"] || req.headers["referrer"] || "").slice(0, 500);
  const userAgent = String(req.headers["user-agent"] || "").slice(0, 1000);
  const ip =
    String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket.remoteAddress ||
    "";

  try {
    const [created] = await db.insert(leads).values({
      ...data,
      referrer,
      userAgent,
      ipAddress: ip.slice(0, 64),
      status: "new",
    }).returning();
    // Fire-and-forget CRM push
    pushLeadToCrm(created.id).catch((err) => logger.error({ err }, "CRM push failed"));
    res.status(201).json({ ok: true, id: created.id });
  } catch (err) {
    logger.error({ err }, "Failed to create lead");
    res.status(500).json({ error: "server_error" });
  }
});

export default router;
export { insertLeadSchema };
