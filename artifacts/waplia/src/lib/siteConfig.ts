import { useEffect, useState } from "react";

export interface SiteConfig {
  settings: Record<string, unknown>;
  menus: Record<string, unknown>;
  testimonials: Array<Record<string, unknown>>;
  faqs: Array<Record<string, unknown>>;
}

let cache: SiteConfig | null = null;
let inflight: Promise<SiteConfig | null> | null = null;

async function fetchConfig(): Promise<SiteConfig | null> {
  if (cache) return cache;
  if (inflight) return inflight;
  inflight = fetch(`${import.meta.env.BASE_URL}api/site-config`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data: SiteConfig | null) => {
      cache = data;
      return data;
    })
    .catch(() => null)
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

// Returns the live CMS config or null while loading / on error. Callers must
// always provide a static fallback so the public site never regresses if the
// API is unreachable.
export function useSiteConfig(): SiteConfig | null {
  const [cfg, setCfg] = useState<SiteConfig | null>(cache);
  useEffect(() => {
    let cancelled = false;
    fetchConfig().then((c) => {
      if (!cancelled) setCfg(c);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return cfg;
}

export function settingString(cfg: SiteConfig | null, key: string, fallback: string): string {
  const v = cfg?.settings?.[key];
  return typeof v === "string" && v.length > 0 ? v : fallback;
}

// Returns the stored value if the key is *present* (even an empty
// string), or undefined when no override has been set at all. This is
// the right helper for fields where blank carries explicit meaning —
// e.g. social URLs, where "" means "hide this icon" and missing means
// "use the bundled default".
export function settingPresent(cfg: SiteConfig | null, key: string): string | undefined {
  const v = cfg?.settings?.[key];
  if (v === undefined || v === null) return undefined;
  return typeof v === "string" ? v : "";
}
