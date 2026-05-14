import { db, crmSettings, crmSyncLogs, leads } from "@workspace/db";
import { eq } from "drizzle-orm";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { logger } from "./logger";

const REQUEST_TIMEOUT_MS = 8000;

/**
 * Validate that a webhook URL is safe to call from the server.
 * - Must be http(s)
 * - Hostname must not resolve to a loopback / private / link-local /
 *   unique-local / cloud-metadata IP range. This blocks SSRF against the
 *   internal network or AWS/GCP metadata endpoints.
 */
async function assertSafeWebhookUrl(rawUrl: string): Promise<URL> {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    throw new Error("Invalid webhook URL");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Webhook URL must use http or https");
  }
  const host = url.hostname;
  // Resolve all addresses (handles dual-stack and DNS rebinding-style entries).
  const addrs: Array<{ address: string; family: number }> = isIP(host)
    ? [{ address: host, family: isIP(host) }]
    : await lookup(host, { all: true });
  for (const a of addrs) {
    if (isBlockedAddress(a.address)) {
      throw new Error(`Webhook host resolves to a blocked address (${a.address})`);
    }
  }
  return url;
}

function isBlockedAddress(addr: string): boolean {
  if (addr === "::" || addr === "::1") return true;
  if (addr.startsWith("fe80:") || addr.startsWith("fc") || addr.startsWith("fd")) return true;
  if (addr.startsWith("::ffff:")) return isBlockedAddress(addr.slice(7));
  const v4 = addr.split(".").map(Number);
  if (v4.length === 4 && v4.every((n) => Number.isInteger(n) && n >= 0 && n <= 255)) {
    const [a, b] = v4;
    if (a === 0) return true;            // 0.0.0.0/8
    if (a === 10) return true;           // private
    if (a === 127) return true;          // loopback
    if (a === 169 && b === 254) return true; // link-local + AWS/GCP metadata
    if (a === 172 && b >= 16 && b <= 31) return true; // private
    if (a === 192 && b === 168) return true;          // private
    if (a >= 224) return true;           // multicast / reserved
  }
  return false;
}

async function fetchWithTimeout(url: string, init: RequestInit): Promise<Response> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

export async function pushLeadToCrm(leadId: number) {
  const [settings] = await db.select().from(crmSettings).limit(1);
  if (!settings || !settings.enabled || !settings.webhookUrl) return;
  const [lead] = await db.select().from(leads).where(eq(leads.id, leadId)).limit(1);
  if (!lead) return;

  let safeUrl: URL;
  try {
    safeUrl = await assertSafeWebhookUrl(settings.webhookUrl);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await db.insert(crmSyncLogs).values({ leadId, success: false, errorMessage: msg, attempt: 1 });
    logger.warn({ leadId, msg }, "CRM webhook URL rejected");
    return;
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(settings.customHeaders || {}),
  };
  if (settings.authHeader) headers.Authorization = settings.authHeader;

  const maxAttempts = (settings.retryCount ?? 1) + 1;
  let lastErr: string | null = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetchWithTimeout(safeUrl.toString(), {
        method: "POST",
        headers,
        body: JSON.stringify({
          id: lead.id,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          company: lead.company,
          website: lead.website,
          subject: lead.subject,
          service: lead.service,
          budget: lead.budget,
          message: lead.message,
          source: lead.source,
          pagePath: lead.pagePath,
          referrer: lead.referrer,
          createdAt: lead.createdAt,
        }),
      });
      const body = await res.text().catch(() => "");
      const ok = res.ok;
      await db.insert(crmSyncLogs).values({
        leadId,
        success: ok,
        statusCode: res.status,
        responseBody: body.slice(0, 5000),
        attempt,
      });
      if (ok) {
        await db.update(leads)
          .set({ crmSyncedAt: new Date(), crmResponse: { status: res.status, body: body.slice(0, 1000) } })
          .where(eq(leads.id, leadId));
        return;
      }
      lastErr = `HTTP ${res.status}`;
    } catch (err) {
      lastErr = err instanceof Error ? err.message : String(err);
      await db.insert(crmSyncLogs).values({
        leadId,
        success: false,
        errorMessage: lastErr,
        attempt,
      });
    }
  }
  logger.warn({ leadId, lastErr }, "CRM sync failed after retries");
}

export async function testCrmWebhook(): Promise<{ ok: boolean; status?: number; error?: string }> {
  const [settings] = await db.select().from(crmSettings).limit(1);
  if (!settings || !settings.webhookUrl) return { ok: false, error: "Webhook URL not configured" };

  let safeUrl: URL;
  try {
    safeUrl = await assertSafeWebhookUrl(settings.webhookUrl);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await db.update(crmSettings)
      .set({ lastTestAt: new Date(), lastTestStatus: "blocked" })
      .where(eq(crmSettings.id, settings.id));
    return { ok: false, error: msg };
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(settings.customHeaders || {}),
  };
  if (settings.authHeader) headers.Authorization = settings.authHeader;
  try {
    const res = await fetchWithTimeout(safeUrl.toString(), {
      method: "POST",
      headers,
      body: JSON.stringify({ test: true, timestamp: new Date().toISOString() }),
    });
    const status = res.ok ? "ok" : "failed";
    await db.update(crmSettings)
      .set({ lastTestAt: new Date(), lastTestStatus: status })
      .where(eq(crmSettings.id, settings.id));
    return { ok: res.ok, status: res.status };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await db.update(crmSettings)
      .set({ lastTestAt: new Date(), lastTestStatus: "error" })
      .where(eq(crmSettings.id, settings.id));
    return { ok: false, error: msg };
  }
}
