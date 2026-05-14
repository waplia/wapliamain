import type { Plugin } from "vite";
import { HEAD_BRANDING_KEYS } from "../src/lib/brandingHeadKeys";

// Branding keys the boot script in index.html consumes for first-paint
// head hydration. Sourced from the shared zero-dep constants module so
// the admin form, public renderers, the boot script (via this plugin),
// and the build/dev injection path stay in lockstep.
const KEYS: readonly string[] = HEAD_BRANDING_KEYS;

const PLACEHOLDER = /<script id="site-config" type="application\/json">[\s\S]*?<\/script>/;

let cache: { html: string; at: number } | null = null;
const TTL_MS = 5_000;

async function loadSettings(): Promise<Record<string, string> | null> {
  if (!process.env.DATABASE_URL) return null;
  try {
    // Lazy-imported so the workspace package isn't pulled in when the
    // database isn't configured. Resolves at runtime in dev and at
    // build time.
    const { db, siteSettings } = await import("@workspace/db");
    const rows = await db.select().from(siteSettings);
    const out: Record<string, string> = {};
    for (const r of rows) {
      if (!KEYS.includes(r.key)) continue;
      if (typeof r.value === "string") out[r.key] = r.value;
    }
    return out;
  } catch {
    return null;
  }
}

export function injectSiteConfig(): Plugin {
  return {
    name: "waplia-inject-site-config",
    // Run before the default index.html transform so the replaced
    // <script id="site-config"> blob is in place before the boot
    // script executes.
    enforce: "pre",
    async transformIndexHtml(html) {
      if (cache && Date.now() - cache.at < TTL_MS) {
        return html.replace(PLACEHOLDER, cache.html);
      }
      const settings = await loadSettings();
      if (!settings) return html; // boot script falls back to async fetch
      const blob = JSON.stringify({ settings });
      const replacement = `<script id="site-config" type="application/json">${blob.replace(/</g, "\\u003c")}</script>`;
      cache = { html: replacement, at: Date.now() };
      return html.replace(PLACEHOLDER, replacement);
    },
  };
}
