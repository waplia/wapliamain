import { createHmac, timingSafeEqual } from "node:crypto";

const SECRET = process.env.ADMIN_JWT_SECRET || "dev-preview-secret-change-me";

// Short-lived HMAC token used to expose unpublished or future-scheduled
// CMS content to a single browser session for review. Format:
//   <base64url(json-payload)>.<base64url(sig)>
// where json-payload = { e: entity, k: key, x: expiresAtMs }.
// JSON encoding avoids ambiguity when the key contains separator characters
// (e.g. CMS keys are `${kind}:${slug}`).

interface PreviewPayload { e: string; k: string; x: number }

export function signPreviewToken(entity: string, key: string, ttlMs = 30 * 60 * 1000): string {
  const payload: PreviewPayload = { e: entity, k: key, x: Date.now() + ttlMs };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = createHmac("sha256", SECRET).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyPreviewToken(token: string, entity: string, key: string): boolean {
  if (typeof token !== "string" || !token.includes(".")) return false;
  const [encoded, sig] = token.split(".", 2);
  if (!encoded || !sig) return false;
  const expected = createHmac("sha256", SECRET).update(encoded).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  let payload: PreviewPayload;
  try {
    payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as PreviewPayload;
  } catch { return false; }
  if (payload.e !== entity || payload.k !== key) return false;
  return typeof payload.x === "number" && payload.x > Date.now();
}
