import { useEffect, useMemo, useState } from "react";
import { api } from "../api";
import { AdminLayout, PageHeader, btnPrimary, btnGhost, btnDanger, inputCls, labelCls } from "../AdminLayout";
import {
  IDENTITY_FIELDS,
  ASSET_FIELDS,
  SOCIAL_FIELDS,
  ALL_BRANDING_KEYS,
  type BrandingField,
  type SocialField,
} from "@/lib/brandingKeys";

interface MediaAsset { id: number; filename: string; url: string }

interface CustomSocial { key: string; label: string; url: string }

function isImageUrl(u: string) {
  return /\.(png|jpe?g|gif|webp|svg|ico)(\?|#|$)/i.test(u);
}

function isValidUrl(u: string) {
  if (!u) return true;
  if (u.startsWith("/")) return true; // relative path to public/
  try {
    const parsed = new URL(u);
    // Reject schemes like `javascript:` or `data:` that could become
    // an XSS vector when rendered as `<a href>` in the public footer
    // or as a `sameAs` URL in JSON-LD.
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function AssetPicker({
  value,
  onChange,
  media,
}: {
  value: string;
  onChange: (v: string) => void;
  media: MediaAsset[];
}) {
  const [pickOpen, setPickOpen] = useState(false);
  return (
    <div>
      <div className="flex gap-2">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste URL or pick from media"
          className={inputCls}
        />
        <button type="button" onClick={() => setPickOpen((p) => !p)} className={btnGhost}>
          {pickOpen ? "Close" : "Pick"}
        </button>
        {value && (
          <button type="button" onClick={() => onChange("")} className={btnDanger} title="Clear">×</button>
        )}
      </div>
      {value && isImageUrl(value) && (
        <div className="mt-2 inline-block rounded-md border border-slate-800 bg-slate-950 p-2">
          <img src={value} alt="" className="h-16 max-w-[180px] object-contain" />
        </div>
      )}
      {pickOpen && (
        <div className="mt-2 max-h-56 overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-2">
          {media.length === 0 && (
            <div className="text-xs text-slate-500 p-2">No media uploaded yet. Add assets in the Media tab.</div>
          )}
          <div className="grid grid-cols-3 gap-2 md:grid-cols-5">
            {media.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  onChange(m.url);
                  setPickOpen(false);
                }}
                className="group flex flex-col items-center rounded border border-slate-800 p-1 hover:border-cyan-500"
                title={m.filename}
              >
                {isImageUrl(m.url) ? (
                  <img src={m.url} alt={m.filename} className="h-10 w-full object-contain" />
                ) : (
                  <span className="text-[10px] text-slate-500">file</span>
                )}
                <span className="mt-1 w-full truncate text-[10px] text-slate-400">{m.filename}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function BrandingPage() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [initial, setInitial] = useState<Record<string, string>>({});
  // Tracks which keys are *present* in the backend settings store
  // (distinct from "stored as empty string" vs "absent"). Used so the
  // save logic can decide whether to write an empty-string override or
  // skip when the user leaves a social field blank.
  const [presentKeys, setPresentKeys] = useState<Set<string>>(new Set());
  // Per-social-key intent set when the user explicitly interacts with a
  // row. Untouched rows have no entry and are never written on save —
  // that's what keeps a Save click from clobbering social defaults the
  // user didn't touch.
  // - "default": remove the override (DELETE) → bundled fallback shows.
  // - "hidden": store explicit empty string (PUT "") → icon hidden.
  // - "custom": store the typed URL (PUT value).
  const [socialIntent, setSocialIntent] = useState<Record<string, "default" | "hidden" | "custom">>({});
  const [customSocials, setCustomSocials] = useState<CustomSocial[]>([]);
  const [initialCustomKeys, setInitialCustomKeys] = useState<string[]>([]);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      const [s, m] = await Promise.all([
        api.get<{ settings: Record<string, unknown> }>("/admin/settings"),
        api.get<{ media: MediaAsset[] }>("/admin/media").catch(() => ({ media: [] as MediaAsset[] })),
      ]);
      const next: Record<string, string> = {};
      const present = new Set<string>();
      for (const k of ALL_BRANDING_KEYS) {
        const has = Object.prototype.hasOwnProperty.call(s.settings, k);
        const v = s.settings[k];
        next[k] = typeof v === "string" ? v : v == null ? "" : String(v);
        if (has) present.add(k);
      }
      // Pull any arbitrary social.* keys not in our known set so editors
      // can manage them too.
      const known = new Set(SOCIAL_FIELDS.map((f) => f.key));
      const customs: CustomSocial[] = [];
      for (const [k, v] of Object.entries(s.settings)) {
        if (!k.startsWith("social.")) continue;
        if (known.has(k)) continue;
        customs.push({
          key: k,
          label: k.replace(/^social\./, "").replace(/(^|\s)\S/g, (c) => c.toUpperCase()),
          url: typeof v === "string" ? v : "",
        });
      }
      setValues(next);
      setInitial(next);
      setPresentKeys(present);
      setCustomSocials(customs);
      setInitialCustomKeys(customs.map((c) => c.key));
      setMedia(m.media || []);
      setLoading(false);
    })();
  }, []);

  function set(k: string, v: string) {
    setValues((p) => ({ ...p, [k]: v }));
  }

  function setSocialValue(k: string, v: string) {
    setValues((p) => ({ ...p, [k]: v }));
    // Typing in the field always means "custom override".
    setSocialIntent((p) => ({ ...p, [k]: "custom" }));
  }

  function setSocialDefault(k: string) {
    setValues((p) => ({ ...p, [k]: "" }));
    setSocialIntent((p) => ({ ...p, [k]: "default" }));
  }

  function setSocialHidden(k: string) {
    setValues((p) => ({ ...p, [k]: "" }));
    setSocialIntent((p) => ({ ...p, [k]: "hidden" }));
  }

  const errors = useMemo(() => {
    const errs: Record<string, string> = {};
    for (const f of SOCIAL_FIELDS) {
      const v = values[f.key] || "";
      if (v && !isValidUrl(v)) errs[f.key] = "Not a valid URL";
    }
    for (const c of customSocials) {
      if (c.url && !isValidUrl(c.url)) errs[c.key] = "Not a valid URL";
      if (!/^social\.[a-z0-9_-]+$/i.test(c.key)) errs[c.key] = "Key must look like social.networkname";
    }
    return errs;
  }, [values, customSocials]);

  async function saveAll() {
    if (Object.keys(errors).length > 0) {
      alert("Please fix the highlighted errors before saving.");
      return;
    }
    setSaving(true);
    try {
      const socialKeys = new Set(SOCIAL_FIELDS.map((f) => f.key));
      // Identity + asset keys: blank → DELETE so they fall back to the
      // built-in default.
      for (const k of ALL_BRANDING_KEYS) {
        if (socialKeys.has(k)) continue;
        const before = initial[k] || "";
        const now = (values[k] || "").trim();
        if (before === now) continue;
        if (now === "") await api.del(`/admin/settings/${encodeURIComponent(k)}`);
        else await api.put("/admin/settings", { key: k, value: now });
      }
      // Social keys: only act on rows the user explicitly interacted
      // with (intent set). Untouched rows preserve their backend state,
      // so saving an unrelated field never clobbers default social
      // links.
      const socialWritten = new Set<string>();
      const socialDeleted = new Set<string>();
      for (const f of SOCIAL_FIELDS) {
        const intent = socialIntent[f.key];
        if (!intent) continue;
        const wasPresent = presentKeys.has(f.key);
        const initialVal = initial[f.key] || "";
        const now = (values[f.key] || "").trim();
        if (intent === "default") {
          // Only DELETE if there's actually a present override to remove.
          if (wasPresent) {
            await api.del(`/admin/settings/${encodeURIComponent(f.key)}`);
            socialDeleted.add(f.key);
          }
        } else if (intent === "hidden") {
          // Skip if already present-and-empty.
          if (!(wasPresent && initialVal === "")) {
            await api.put("/admin/settings", { key: f.key, value: "" });
            socialWritten.add(f.key);
          }
        } else {
          // custom — write the URL.
          if (!(wasPresent && initialVal === now)) {
            await api.put("/admin/settings", { key: f.key, value: now });
            socialWritten.add(f.key);
          }
        }
      }
      // Custom socials: upsert non-empty, delete removed.
      const stillThere = new Set(customSocials.map((c) => c.key));
      for (const k of initialCustomKeys) {
        if (!stillThere.has(k)) await api.del(`/admin/settings/${encodeURIComponent(k)}`);
      }
      for (const c of customSocials) {
        const url = c.url.trim();
        if (!url) {
          if (initialCustomKeys.includes(c.key)) {
            await api.del(`/admin/settings/${encodeURIComponent(c.key)}`);
          }
          continue;
        }
        await api.put("/admin/settings", { key: c.key, value: url });
      }
      setInitial({ ...values });
      setPresentKeys((prev) => {
        const out = new Set(prev);
        for (const k of socialWritten) out.add(k);
        for (const k of socialDeleted) out.delete(k);
        // Identity/asset keys we DELETEd are no longer present;
        // ones we wrote a non-empty value to are now present.
        for (const k of ALL_BRANDING_KEYS) {
          if (socialKeys.has(k)) continue;
          const now = (values[k] || "").trim();
          if (now === "") out.delete(k);
          else out.add(k);
        }
        return out;
      });
      setSocialIntent({});
      setInitialCustomKeys(customSocials.filter((c) => c.url.trim()).map((c) => c.key));
      setSavedAt(Date.now());
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <PageHeader title="Branding & social" />
        <div className="text-slate-400 text-sm">Loading…</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <PageHeader
        title="Branding & social"
        action={
          <div className="flex items-center gap-3">
            {savedAt && <span className="text-xs text-emerald-300">Saved</span>}
            <button onClick={saveAll} disabled={saving} className={btnPrimary}>
              {saving ? "Saving…" : "Save all"}
            </button>
          </div>
        }
      />
      <p className="mb-6 text-sm text-slate-400">
        These values are used across every page (navbar, footer, social share previews, browser tab).
        Leave a field blank to fall back to the built-in default.
      </p>

      <Section title="Identity" subtitle="Site name, tagline, and copyright.">
        <div className="grid gap-4 md:grid-cols-2">
          {IDENTITY_FIELDS.map((f) => (
            <TextField key={f.key} f={f} value={values[f.key] || ""} onChange={(v) => set(f.key, v)} />
          ))}
        </div>
      </Section>

      <Section
        title="Logo, favicon & share image"
        subtitle="Paste a URL or pick a previously uploaded asset."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {ASSET_FIELDS.map((f) => (
            <div key={f.key}>
              <label className={labelCls}>{f.label}</label>
              {f.key === "branding.themeColor" ? (
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={values[f.key] || f.fallback || "#000000"}
                    onChange={(e) => set(f.key, e.target.value)}
                    className="h-10 w-14 rounded border border-slate-700 bg-slate-950"
                  />
                  <input
                    value={values[f.key] || ""}
                    onChange={(e) => set(f.key, e.target.value)}
                    placeholder={f.fallback}
                    className={inputCls}
                  />
                </div>
              ) : (
                <AssetPicker value={values[f.key] || ""} onChange={(v) => set(f.key, v)} media={media} />
              )}
              {f.hint && <p className="mt-1 text-[11px] text-slate-500">{f.hint}</p>}
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Social media"
        subtitle="Each row accepts a full URL. Leave blank to hide that icon on the public site. Networks with a built-in default URL show it below — click 'Use default' to restore it."
      >
        <div className="grid gap-3 md:grid-cols-2">
          {SOCIAL_FIELDS.map((f) => (
            <SocialRow
              key={f.key}
              f={f}
              value={values[f.key] || ""}
              present={presentKeys.has(f.key)}
              intent={socialIntent[f.key]}
              error={errors[f.key]}
              onChange={(v) => setSocialValue(f.key, v)}
              onUseDefault={() => setSocialDefault(f.key)}
              onHide={() => setSocialHidden(f.key)}
            />
          ))}
        </div>
        <div className="mt-6 border-t border-slate-800 pt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Other networks
          </h4>
          <div className="space-y-2">
            {customSocials.map((c, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={c.label}
                  onChange={(e) =>
                    setCustomSocials((p) => p.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))
                  }
                  placeholder="Label (e.g. Behance)"
                  className={`${inputCls} max-w-[180px]`}
                />
                <input
                  value={c.key}
                  onChange={(e) =>
                    setCustomSocials((p) => p.map((x, j) => (j === i ? { ...x, key: e.target.value } : x)))
                  }
                  placeholder="social.behance"
                  className={`${inputCls} max-w-[200px] font-mono text-xs`}
                />
                <input
                  value={c.url}
                  onChange={(e) =>
                    setCustomSocials((p) => p.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))
                  }
                  placeholder="https://…"
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => setCustomSocials((p) => p.filter((_, j) => j !== i))}
                  className={btnDanger}
                >
                  ×
                </button>
              </div>
            ))}
            {customSocials.some((c) => errors[c.key]) && (
              <p className="text-xs text-red-400">Some custom rows have errors. Keys must look like <code>social.networkname</code>.</p>
            )}
            <button
              type="button"
              onClick={() =>
                setCustomSocials((p) => [...p, { key: `social.network${p.length + 1}`, label: "", url: "" }])
              }
              className={btnGhost}
            >
              + Add another network
            </button>
          </div>
        </div>
      </Section>

      <div className="mt-8 flex justify-end">
        <button onClick={saveAll} disabled={saving} className={btnPrimary}>
          {saving ? "Saving…" : "Save all"}
        </button>
      </div>
    </AdminLayout>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="mb-8 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
      <header className="mb-4">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </header>
      {children}
    </section>
  );
}

function TextField({ f, value, onChange }: { f: BrandingField; value: string; onChange: (v: string) => void }) {
  const isLong = f.key === "site.description" || f.key === "footer.copyright";
  return (
    <div className={isLong ? "md:col-span-2" : ""}>
      <label className={labelCls}>{f.label}</label>
      {isLong ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={f.fallback}
          rows={2}
          className={inputCls}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={f.fallback}
          className={inputCls}
        />
      )}
      {f.hint && <p className="mt-1 text-[11px] text-slate-500">{f.hint}</p>}
    </div>
  );
}

function SocialRow({
  f,
  value,
  error,
  present,
  intent,
  onChange,
  onUseDefault,
  onHide,
}: {
  f: SocialField;
  value: string;
  error?: string;
  present: boolean;
  intent?: "default" | "hidden" | "custom";
  onChange: (v: string) => void;
  onUseDefault: () => void;
  onHide: () => void;
}) {
  // Derive the effective status badge for this row.
  // After a save (or on initial load) intent is undefined, so we look at
  // the backend state captured in `present`/`value`. Once the user
  // interacts, intent takes precedence.
  let status: "default" | "hidden" | "custom";
  if (intent) status = intent;
  else if (!present) status = "default";
  else if (value === "") status = "hidden";
  else status = "custom";

  const badge =
    status === "default"
      ? { text: f.fallback ? "Default" : "Hidden", cls: "text-slate-400" }
      : status === "hidden"
        ? { text: "Hidden", cls: "text-amber-400" }
        : { text: "Custom", cls: "text-emerald-400" };

  return (
    <div>
      <div className="flex items-center justify-between">
        <label className={labelCls}>{f.label}</label>
        <span className={`text-[10px] uppercase tracking-wider ${badge.cls}`}>{badge.text}</span>
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={f.fallback || "https://… (leave blank + click Hide to suppress)"}
        className={`${inputCls} ${error ? "border-red-500" : ""}`}
      />
      {error && <p className="mt-1 text-[11px] text-red-400">{error}</p>}
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
        {f.fallback ? (
          <>
            <span>
              Default: <span className="text-slate-400">{f.fallback}</span>
            </span>
            {status !== "default" && (
              <button type="button" onClick={onUseDefault} className="text-cyan-400 hover:text-cyan-300 underline">
                Use default
              </button>
            )}
            {status !== "hidden" && (
              <button type="button" onClick={onHide} className="text-amber-400 hover:text-amber-300 underline">
                Hide
              </button>
            )}
          </>
        ) : (
          <span>No built-in default. Type a URL or leave blank to omit.</span>
        )}
      </div>
    </div>
  );
}
