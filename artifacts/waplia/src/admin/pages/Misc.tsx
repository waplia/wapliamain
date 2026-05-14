import { useEffect, useState } from "react";
import { api } from "../api";
import { AdminLayout, PageHeader, btnPrimary, btnGhost, btnDanger, inputCls, labelCls } from "../AdminLayout";

// ---------- SEO Overrides ----------
interface SeoRow { id: number; path: string; title: string; description: string; keywords: string; ogImage: string; canonical: string; noindex: boolean }
export function SeoPage() {
  const [rows, setRows] = useState<SeoRow[]>([]);
  const [draft, setDraft] = useState<Partial<SeoRow>>({ path: "", title: "", description: "", noindex: false });
  async function load() { const d = await api.get<{ overrides: SeoRow[] }>("/admin/seo"); setRows(d.overrides); }
  useEffect(() => { load(); }, []);
  async function add() { if (!draft.path) return; await api.post("/admin/seo", draft); setDraft({ path: "", title: "", description: "", noindex: false }); load(); }
  async function update(r: SeoRow, patch: Partial<SeoRow>) { await api.patch(`/admin/seo/${r.id}`, patch); load(); }
  async function del(id: number) { if (!confirm("Delete?")) return; await api.del(`/admin/seo/${id}`); load(); }
  // Compute a lightweight audit of common SEO problems in the current
  // override set. Surfaced as a panel above the editor so editors see
  // issues without needing an external tool.
  const warnings = rows.flatMap((r) => {
    const ws: string[] = [];
    if (!r.title) ws.push("missing title");
    else if (r.title.length < 30) ws.push(`title too short (${r.title.length})`);
    else if (r.title.length > 60) ws.push(`title too long (${r.title.length})`);
    if (!r.description) ws.push("missing description");
    else if (r.description.length < 70) ws.push(`description too short (${r.description.length})`);
    else if (r.description.length > 160) ws.push(`description too long (${r.description.length})`);
    if (!r.canonical) ws.push("no canonical");
    return ws.map((w) => ({ path: r.path, w }));
  });
  return (
    <AdminLayout>
      <PageHeader title="SEO overrides" />
      {warnings.length > 0 && (
        <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-amber-200">
          <h3 className="text-sm font-semibold mb-2">Audit · {warnings.length} warning{warnings.length === 1 ? "" : "s"}</h3>
          <ul className="text-xs space-y-1 max-h-40 overflow-auto">
            {warnings.slice(0, 50).map((w, i) => (
              <li key={i}><span className="font-mono text-amber-300">{w.path}</span> — {w.w}</li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] opacity-80">Paths without an override fall back to the static SEO defaults.</p>
        </div>
      )}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-6">
        <h3 className="text-sm font-semibold text-white mb-3">Add override</h3>
        <div className="grid md:grid-cols-2 gap-3">
          <div><label className={labelCls}>Path (e.g. /services/web)</label><input value={draft.path || ""} onChange={(e) => setDraft((p) => ({ ...p, path: e.target.value }))} className={inputCls} /></div>
          <div><label className={labelCls}>Meta title</label><input value={draft.title || ""} onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))} className={inputCls} /></div>
          <div className="md:col-span-2"><label className={labelCls}>Meta description</label><textarea value={draft.description || ""} onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))} rows={2} className={inputCls} /></div>
          <div><label className={labelCls}>OG image URL</label><input value={draft.ogImage || ""} onChange={(e) => setDraft((p) => ({ ...p, ogImage: e.target.value }))} className={inputCls} /></div>
          <div><label className={labelCls}>Canonical URL</label><input value={draft.canonical || ""} onChange={(e) => setDraft((p) => ({ ...p, canonical: e.target.value }))} className={inputCls} /></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!draft.noindex} onChange={(e) => setDraft((p) => ({ ...p, noindex: e.target.checked }))} /><span>noindex</span></label>
        </div>
        <div className="mt-3"><button onClick={add} className={btnPrimary}>Add override</button></div>
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <details key={r.id} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
            <summary className="cursor-pointer flex items-center justify-between">
              <div><span className="text-cyan-300 font-mono text-sm">{r.path}</span> <span className="text-slate-500 text-xs ml-2">{r.title || "(no title)"}</span></div>
              <button onClick={(e) => { e.preventDefault(); del(r.id); }} className={btnDanger}>Delete</button>
            </summary>
            <div className="mt-3 grid md:grid-cols-2 gap-3">
              <input defaultValue={r.title} placeholder="Title" onBlur={(e) => update(r, { title: e.target.value })} className={inputCls} />
              <input defaultValue={r.canonical} placeholder="Canonical" onBlur={(e) => update(r, { canonical: e.target.value })} className={inputCls} />
              <textarea defaultValue={r.description} placeholder="Description" rows={2} onBlur={(e) => update(r, { description: e.target.value })} className={`${inputCls} md:col-span-2`} />
              <input defaultValue={r.ogImage} placeholder="OG image" onBlur={(e) => update(r, { ogImage: e.target.value })} className={inputCls} />
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked={r.noindex} onChange={(e) => update(r, { noindex: e.target.checked })} /><span>noindex</span></label>
            </div>
          </details>
        ))}
        {rows.length === 0 && <div className="text-slate-500 text-sm">No overrides yet.</div>}
      </div>
    </AdminLayout>
  );
}

// ---------- Menus (header + footer JSON editor) ----------
export function MenusPage() {
  const [menus, setMenus] = useState<Array<{ location: string; items: unknown }>>([]);
  const [editing, setEditing] = useState<Record<string, string>>({});
  async function load() { const d = await api.get<{ menus: Array<{ location: string; items: unknown }> }>("/admin/menus"); setMenus(d.menus); }
  useEffect(() => { load(); }, []);
  async function save(location: string) {
    try {
      const items = JSON.parse(editing[location] || "[]");
      await api.put("/admin/menus", { location, items });
      load();
    } catch { alert("Invalid JSON"); }
  }
  function ensureRow(loc: string) { if (!menus.find((m) => m.location === loc)) setMenus((p) => [...p, { location: loc, items: [] }]); }
  return (
    <AdminLayout>
      <PageHeader title="Navigation menus" />
      <p className="text-sm text-slate-400 mb-4">Override the static header / footer menu structure with JSON. Falls back to the built-in menus if empty.</p>
      <div className="flex gap-2 mb-4">
        <button onClick={() => ensureRow("header")} className={btnGhost}>+ header</button>
        <button onClick={() => ensureRow("footer")} className={btnGhost}>+ footer</button>
      </div>
      <div className="space-y-4">
        {menus.map((m) => (
          <div key={m.location} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-white">{m.location}</h3>
              <button onClick={() => save(m.location)} className={btnPrimary}>Save</button>
            </div>
            <textarea
              defaultValue={JSON.stringify(m.items ?? [], null, 2)}
              onChange={(e) => setEditing((p) => ({ ...p, [m.location]: e.target.value }))}
              rows={14}
              className={`${inputCls} font-mono text-xs`}
            />
          </div>
        ))}
        {menus.length === 0 && <div className="text-slate-500 text-sm">No overrides — the site uses its built-in menus.</div>}
      </div>
    </AdminLayout>
  );
}

// ---------- Testimonials ----------
interface Testimonial { id: number; authorName: string; authorRole: string; authorCompany: string; authorAvatar: string; rating: number; quote: string; isFeatured: boolean; isPublished: boolean; sortOrder: number }
const emptyT: Partial<Testimonial> = { authorName: "", authorRole: "", authorCompany: "", authorAvatar: "", rating: 5, quote: "", isFeatured: false, isPublished: true, sortOrder: 0 };
export function TestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [draft, setDraft] = useState<Partial<Testimonial>>(emptyT);
  async function load() { const d = await api.get<{ testimonials: Testimonial[] }>("/admin/testimonials"); setItems(d.testimonials); }
  useEffect(() => { load(); }, []);
  async function add() { if (!draft.authorName || !draft.quote) return; await api.post("/admin/testimonials", draft); setDraft(emptyT); load(); }
  async function update(t: Testimonial, patch: Partial<Testimonial>) { await api.patch(`/admin/testimonials/${t.id}`, patch); load(); }
  async function del(id: number) { if (!confirm("Delete?")) return; await api.del(`/admin/testimonials/${id}`); load(); }
  return (
    <AdminLayout>
      <PageHeader title="Testimonials" />
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-6">
        <h3 className="text-sm font-semibold text-white mb-3">Add testimonial</h3>
        <div className="grid md:grid-cols-2 gap-3">
          <input placeholder="Author name *" value={draft.authorName || ""} onChange={(e) => setDraft((p) => ({ ...p, authorName: e.target.value }))} className={inputCls} />
          <input placeholder="Role" value={draft.authorRole || ""} onChange={(e) => setDraft((p) => ({ ...p, authorRole: e.target.value }))} className={inputCls} />
          <input placeholder="Company" value={draft.authorCompany || ""} onChange={(e) => setDraft((p) => ({ ...p, authorCompany: e.target.value }))} className={inputCls} />
          <input placeholder="Avatar URL" value={draft.authorAvatar || ""} onChange={(e) => setDraft((p) => ({ ...p, authorAvatar: e.target.value }))} className={inputCls} />
          <input type="number" min="1" max="5" placeholder="Rating" value={draft.rating ?? 5} onChange={(e) => setDraft((p) => ({ ...p, rating: Number(e.target.value) }))} className={inputCls} />
          <textarea placeholder="Quote *" value={draft.quote || ""} onChange={(e) => setDraft((p) => ({ ...p, quote: e.target.value }))} rows={3} className={`${inputCls} md:col-span-2`} />
        </div>
        <div className="mt-3"><button onClick={add} className={btnPrimary}>Add</button></div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((t) => (
          <div key={t.id} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="font-semibold text-white">{t.authorName}</div>
                <div className="text-xs text-slate-400">{t.authorRole} {t.authorCompany && `· ${t.authorCompany}`}</div>
              </div>
              <button onClick={() => del(t.id)} className={btnDanger}>Delete</button>
            </div>
            <p className="text-slate-300 text-sm italic mb-3">"{t.quote}"</p>
            <div className="flex flex-wrap gap-3 text-xs">
              <label className="flex items-center gap-1"><input type="checkbox" defaultChecked={t.isPublished} onChange={(e) => update(t, { isPublished: e.target.checked })} /><span>Published</span></label>
              <label className="flex items-center gap-1"><input type="checkbox" defaultChecked={t.isFeatured} onChange={(e) => update(t, { isFeatured: e.target.checked })} /><span>Featured</span></label>
              <label className="flex items-center gap-1"><span className="text-slate-400">Order</span><input type="number" defaultValue={t.sortOrder} onBlur={(e) => update(t, { sortOrder: Number(e.target.value) })} className="w-16 px-1 bg-slate-950 border border-slate-700 rounded text-white text-xs" /></label>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="text-slate-500 text-sm md:col-span-2">No testimonials yet.</div>}
      </div>
    </AdminLayout>
  );
}

// ---------- FAQs ----------
interface Faq { id: number; question: string; answer: string; category: string; placement: string; isPublished: boolean; sortOrder: number }
const PLACEMENT_HINTS = ["", "global", "page:/contact", "page:/about", "service:web-development-services", "industry:education", "trending:ai-development"];
export function FaqsPage() {
  const [items, setItems] = useState<Faq[]>([]);
  const [draft, setDraft] = useState<Partial<Faq>>({ question: "", answer: "", category: "general", placement: "", isPublished: true, sortOrder: 0 });
  async function load() { const d = await api.get<{ faqs: Faq[] }>("/admin/faqs"); setItems(d.faqs); }
  useEffect(() => { load(); }, []);
  async function add() { if (!draft.question || !draft.answer) return; await api.post("/admin/faqs", draft); setDraft({ question: "", answer: "", category: "general", placement: "", isPublished: true, sortOrder: 0 }); load(); }
  async function update(f: Faq, patch: Partial<Faq>) { await api.patch(`/admin/faqs/${f.id}`, patch); load(); }
  async function del(id: number) { if (!confirm("Delete?")) return; await api.del(`/admin/faqs/${id}`); load(); }
  return (
    <AdminLayout>
      <PageHeader title="FAQs" />
      <p className="text-sm text-slate-400 mb-4">
        Use <strong>placement</strong> to scope an FAQ to a specific public page (e.g. <code className="text-cyan-300">service:web-development-services</code>) or leave blank / use <code className="text-cyan-300">global</code> for the site-wide FAQ block.
      </p>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-6">
        <div className="grid gap-3">
          <input placeholder="Question *" value={draft.question || ""} onChange={(e) => setDraft((p) => ({ ...p, question: e.target.value }))} className={inputCls} />
          <textarea placeholder="Answer *" value={draft.answer || ""} onChange={(e) => setDraft((p) => ({ ...p, answer: e.target.value }))} rows={3} className={inputCls} />
          <div className="grid md:grid-cols-2 gap-3">
            <input placeholder="Category" value={draft.category || ""} onChange={(e) => setDraft((p) => ({ ...p, category: e.target.value }))} className={inputCls} />
            <input placeholder="Placement (e.g. global, service:slug)" list="faq-placement-list" value={draft.placement || ""} onChange={(e) => setDraft((p) => ({ ...p, placement: e.target.value }))} className={inputCls} />
            <datalist id="faq-placement-list">
              {PLACEMENT_HINTS.map((p) => <option key={p} value={p} />)}
            </datalist>
          </div>
          <button onClick={add} className={btnPrimary}>Add FAQ</button>
        </div>
      </div>
      <div className="space-y-3">
        {items.map((f) => (
          <div key={f.id} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
            <div className="flex justify-between items-start gap-3">
              <div className="flex-1">
                <input defaultValue={f.question} onBlur={(e) => update(f, { question: e.target.value })} className={`${inputCls} font-semibold mb-2`} />
                <textarea defaultValue={f.answer} onBlur={(e) => update(f, { answer: e.target.value })} rows={3} className={inputCls} />
                <div className="flex flex-wrap gap-3 text-xs mt-2 items-center">
                  <label className="flex items-center gap-1"><input type="checkbox" defaultChecked={f.isPublished} onChange={(e) => update(f, { isPublished: e.target.checked })} /><span>Published</span></label>
                  <input defaultValue={f.category} placeholder="category" onBlur={(e) => update(f, { category: e.target.value })} className="px-2 py-0.5 bg-slate-950 border border-slate-700 rounded text-white text-xs" />
                  <input defaultValue={f.placement} placeholder="placement" list="faq-placement-list" onBlur={(e) => update(f, { placement: e.target.value })} className="px-2 py-0.5 bg-slate-950 border border-slate-700 rounded text-white text-xs min-w-[180px]" />
                  <input type="number" defaultValue={f.sortOrder} placeholder="order" onBlur={(e) => update(f, { sortOrder: Number(e.target.value) })} className="w-16 px-2 py-0.5 bg-slate-950 border border-slate-700 rounded text-white text-xs" />
                </div>
              </div>
              <button onClick={() => del(f.id)} className={btnDanger}>Delete</button>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="text-slate-500 text-sm">No FAQs yet.</div>}
      </div>
    </AdminLayout>
  );
}

// ---------- Media (URL-based registry) ----------
interface MediaAsset { id: number; filename: string; url: string; mimeType: string; sizeBytes: number; altText: string; createdAt: string }
export function MediaPage() {
  const [items, setItems] = useState<MediaAsset[]>([]);
  const [draft, setDraft] = useState({ filename: "", url: "", altText: "" });
  async function load() { const d = await api.get<{ media: MediaAsset[] }>("/admin/media"); setItems(d.media); }
  useEffect(() => { load(); }, []);
  async function add() {
    if (!draft.url) return;
    await api.post("/admin/media", { ...draft, filename: draft.filename || draft.url.split("/").pop() || "asset", mimeType: "", sizeBytes: 0 });
    setDraft({ filename: "", url: "", altText: "" }); load();
  }
  async function del(id: number) { if (!confirm("Delete?")) return; await api.del(`/admin/media/${id}`); load(); }
  return (
    <AdminLayout>
      <PageHeader title="Media" />
      <p className="text-sm text-slate-400 mb-4">Track media assets by URL. Paste links from object storage, your CDN, or external image hosts. Use these URLs in blog posts, pages, and SEO fields.</p>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-6">
        <div className="grid md:grid-cols-3 gap-3">
          <input placeholder="Filename (optional)" value={draft.filename} onChange={(e) => setDraft((p) => ({ ...p, filename: e.target.value }))} className={inputCls} />
          <input placeholder="URL *" value={draft.url} onChange={(e) => setDraft((p) => ({ ...p, url: e.target.value }))} className={`${inputCls} md:col-span-2`} />
          <input placeholder="Alt text" value={draft.altText} onChange={(e) => setDraft((p) => ({ ...p, altText: e.target.value }))} className={`${inputCls} md:col-span-2`} />
          <button onClick={add} className={btnPrimary}>Add</button>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((m) => (
          <div key={m.id} className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
            <div className="aspect-video bg-slate-950 flex items-center justify-center">
              {/(\.png|\.jpg|\.jpeg|\.gif|\.webp|\.svg)$/i.test(m.url) ? (
                <img src={m.url} alt={m.altText} className="max-w-full max-h-full object-contain" />
              ) : (
                <span className="text-xs text-slate-500">{m.mimeType || "file"}</span>
              )}
            </div>
            <div className="p-2">
              <div className="text-xs text-white truncate">{m.filename}</div>
              <input type="text" readOnly value={m.url} onClick={(e) => (e.target as HTMLInputElement).select()} className="w-full mt-1 px-1 py-0.5 bg-slate-950 border border-slate-700 rounded text-xs text-cyan-300" />
              <div className="flex justify-between mt-1">
                <a href={m.url} target="_blank" rel="noreferrer" className="text-xs text-slate-400 hover:text-white">Open ↗</a>
                <button onClick={() => del(m.id)} className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="col-span-full text-slate-500 text-sm">No media yet.</div>}
      </div>
    </AdminLayout>
  );
}

// ---------- Settings (key/value) ----------
export function SettingsPage() {
  const [data, setData] = useState<Record<string, unknown>>({});
  const [k, setK] = useState(""); const [v, setV] = useState("");
  async function load() { const d = await api.get<{ settings: Record<string, unknown> }>("/admin/settings"); setData(d.settings); }
  useEffect(() => { load(); }, []);
  async function save(key: string, val: unknown) { await api.put("/admin/settings", { key, value: val }); load(); }
  async function del(key: string) { if (!confirm(`Delete ${key}?`)) return; await api.del(`/admin/settings/${encodeURIComponent(key)}`); load(); }
  async function add() { if (!k) return; let parsed: unknown = v; try { parsed = JSON.parse(v); } catch { /* keep as string */ } await save(k, parsed); setK(""); setV(""); }
  return (
    <AdminLayout>
      <PageHeader title="Site settings" />
      <p className="text-sm text-slate-400 mb-4">Generic key/value overrides. Common keys: <code className="text-cyan-300">site.name</code>, <code className="text-cyan-300">site.tagline</code>, <code className="text-cyan-300">contact.email</code>, <code className="text-cyan-300">contact.phone</code>, <code className="text-cyan-300">contact.address</code>, <code className="text-cyan-300">social.linkedin</code>.</p>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-6">
        <div className="flex gap-3">
          <input placeholder="key" value={k} onChange={(e) => setK(e.target.value)} className={`${inputCls} max-w-xs`} />
          <input placeholder='value (string or JSON)' value={v} onChange={(e) => setV(e.target.value)} className={inputCls} />
          <button onClick={add} className={btnPrimary}>Set</button>
        </div>
      </div>
      <div className="space-y-2">
        {Object.entries(data).map(([key, val]) => (
          <div key={key} className="bg-slate-900/60 border border-slate-800 rounded-lg px-4 py-3 flex gap-3 items-center">
            <code className="text-cyan-300 text-sm w-48 shrink-0 truncate">{key}</code>
            <input
              defaultValue={typeof val === "string" ? val : JSON.stringify(val)}
              onBlur={(e) => { let p: unknown = e.target.value; try { p = JSON.parse(e.target.value); } catch { /* keep */ } save(key, p); }}
              className={inputCls}
            />
            <button onClick={() => del(key)} className={btnDanger}>×</button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

// ---------- Contact info (settings shortcut) ----------
export function ContactInfoPage() {
  const [s, setS] = useState<Record<string, string>>({ "contact.email": "", "contact.phone": "", "contact.whatsapp": "", "contact.address": "" });
  useEffect(() => {
    api.get<{ settings: Record<string, unknown> }>("/admin/settings").then((d) => {
      const next: Record<string, string> = { ...s };
      for (const k of Object.keys(next)) {
        const v = d.settings[k];
        next[k] = typeof v === "string" ? v : v ? JSON.stringify(v) : "";
      }
      setS(next);
    });
    // eslint-disable-next-line
  }, []);
  async function saveAll() {
    for (const [k, v] of Object.entries(s)) await api.put("/admin/settings", { key: k, value: v });
    alert("Saved");
  }
  return (
    <AdminLayout>
      <PageHeader title="Contact info" action={<button onClick={saveAll} className={btnPrimary}>Save</button>} />
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 max-w-2xl space-y-3">
        <div><label className={labelCls}>Email</label><input value={s["contact.email"]} onChange={(e) => setS((p) => ({ ...p, "contact.email": e.target.value }))} className={inputCls} /></div>
        <div><label className={labelCls}>Phone</label><input value={s["contact.phone"]} onChange={(e) => setS((p) => ({ ...p, "contact.phone": e.target.value }))} className={inputCls} /></div>
        <div><label className={labelCls}>WhatsApp</label><input value={s["contact.whatsapp"]} onChange={(e) => setS((p) => ({ ...p, "contact.whatsapp": e.target.value }))} className={inputCls} /></div>
        <div><label className={labelCls}>Address</label><textarea value={s["contact.address"]} onChange={(e) => setS((p) => ({ ...p, "contact.address": e.target.value }))} rows={3} className={inputCls} /></div>
      </div>
      <p className="text-xs text-slate-500 mt-4">These keys live under Site settings and override the static values shown on the public site.</p>
    </AdminLayout>
  );
}

// ---------- Footer (settings shortcut) ----------
export function FooterPage() {
  const [val, setVal] = useState("");
  useEffect(() => { api.get<{ settings: Record<string, unknown> }>("/admin/settings").then((d) => setVal(typeof d.settings["footer.text"] === "string" ? String(d.settings["footer.text"]) : "")); }, []);
  async function save() { await api.put("/admin/settings", { key: "footer.text", value: val }); alert("Saved"); }
  return (
    <AdminLayout>
      <PageHeader title="Footer" action={<button onClick={save} className={btnPrimary}>Save</button>} />
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 max-w-3xl">
        <label className={labelCls}>Footer text / tagline (Markdown)</label>
        <textarea value={val} onChange={(e) => setVal(e.target.value)} rows={6} className={inputCls} />
        <p className="text-xs text-slate-500 mt-2">For full footer link/menu structure, use the Menus tab and the <code>footer</code> location.</p>
      </div>
    </AdminLayout>
  );
}

// ---------- CRM webhook ----------
interface CrmSettings { id?: number; enabled: boolean; webhookUrl: string; authHeader: string; retryCount: number; lastTestAt?: string | null; lastTestStatus?: string | null }
export function CrmPage() {
  const [s, setS] = useState<CrmSettings>({ enabled: false, webhookUrl: "", authHeader: "", retryCount: 2 });
  const [testResult, setTestResult] = useState<string>("");
  useEffect(() => { api.get<{ settings: CrmSettings | null }>("/admin/crm").then((d) => { if (d.settings) setS(d.settings); }); }, []);
  async function save() { await api.put("/admin/crm", s); alert("Saved"); }
  async function test() {
    setTestResult("Testing…");
    const r = await api.post<{ ok: boolean; status?: number; error?: string }>("/admin/crm/test");
    setTestResult(r.ok ? `✓ ok (HTTP ${r.status})` : `✗ failed: ${r.error || `HTTP ${r.status}`}`);
  }
  return (
    <AdminLayout>
      <PageHeader title="CRM webhook" />
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 max-w-2xl space-y-3">
        <label className="flex items-center gap-2"><input type="checkbox" checked={s.enabled} onChange={(e) => setS((p) => ({ ...p, enabled: e.target.checked }))} /><span>Enable CRM forwarding</span></label>
        <div><label className={labelCls}>Webhook URL</label><input value={s.webhookUrl} onChange={(e) => setS((p) => ({ ...p, webhookUrl: e.target.value }))} className={inputCls} placeholder="https://hooks.example.com/leads" /></div>
        <div><label className={labelCls}>Authorization header (optional)</label><input value={s.authHeader} onChange={(e) => setS((p) => ({ ...p, authHeader: e.target.value }))} className={inputCls} placeholder="Bearer …" /></div>
        <div><label className={labelCls}>Retry count</label><input type="number" min="0" max="5" value={s.retryCount} onChange={(e) => setS((p) => ({ ...p, retryCount: Number(e.target.value) }))} className={`${inputCls} max-w-xs`} /></div>
        <div className="flex gap-3 pt-2">
          <button onClick={save} className={btnPrimary}>Save</button>
          <button onClick={test} className={btnGhost}>Send test</button>
          {testResult && <span className="text-sm py-2">{testResult}</span>}
        </div>
        {s.lastTestAt && <p className="text-xs text-slate-400">Last test: {new Date(s.lastTestAt).toLocaleString()} ({s.lastTestStatus})</p>}
      </div>
      <div className="mt-6 max-w-2xl bg-slate-900/40 border border-slate-800 rounded-xl p-4 text-xs text-slate-400">
        <h4 className="text-white font-semibold mb-2">Payload format</h4>
        <pre className="overflow-x-auto">{`POST <webhook URL>
Content-Type: application/json
{ id, name, email, phone, company, website, subject, service, budget,
  message, source, pagePath, referrer, createdAt }`}</pre>
      </div>
    </AdminLayout>
  );
}

// ---------- Admin Users (super-admin only) ----------
interface UserRow { id: number; email: string; name: string; role: string; isActive: boolean; lastLoginAt: string | null }
export function UsersPage() {
  const [items, setItems] = useState<UserRow[]>([]);
  const [draft, setDraft] = useState({ email: "", name: "", password: "", role: "editor" as "editor" | "viewer" });
  const [error, setError] = useState("");
  async function load() {
    try { const d = await api.get<{ users: UserRow[] }>("/admin/users"); setItems(d.users); setError(""); }
    catch (e) { setError(e instanceof Error ? e.message : "Forbidden"); }
  }
  useEffect(() => { load(); }, []);
  async function add() {
    setError("");
    try { await api.post("/admin/users", draft); setDraft({ email: "", name: "", password: "", role: "editor" }); load(); }
    catch (e) { setError(e instanceof Error ? e.message : "Create failed"); }
  }
  async function update(u: UserRow, patch: Partial<UserRow & { password?: string }>) { await api.patch(`/admin/users/${u.id}`, patch); load(); }
  async function del(id: number) { if (!confirm("Delete user?")) return; await api.del(`/admin/users/${id}`); load(); }
  return (
    <AdminLayout>
      <PageHeader title="Admin users" />
      {error && <div className="mb-4 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">{error}</div>}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-6">
        <h3 className="text-sm font-semibold text-white mb-3">Add user</h3>
        <div className="grid md:grid-cols-4 gap-3">
          <input placeholder="Email" value={draft.email} onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))} className={inputCls} />
          <input placeholder="Name" value={draft.name} onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))} className={inputCls} />
          <input type="password" placeholder="Password (min 8)" value={draft.password} onChange={(e) => setDraft((p) => ({ ...p, password: e.target.value }))} className={inputCls} />
          <select value={draft.role} onChange={(e) => setDraft((p) => ({ ...p, role: e.target.value as "editor" | "viewer" }))} className={inputCls}>
            <option value="editor">editor</option><option value="viewer">viewer</option>
          </select>
        </div>
        <div className="mt-3"><button onClick={add} className={btnPrimary}>Add</button></div>
      </div>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 text-xs uppercase text-slate-400"><tr>
            <th className="text-left px-4 py-2">Email</th><th className="text-left px-4 py-2">Name</th><th className="text-left px-4 py-2">Role</th><th className="text-left px-4 py-2">Active</th><th className="text-left px-4 py-2">Last login</th><th className="px-4 py-2"></th>
          </tr></thead>
          <tbody>
            {items.map((u) => (
              <tr key={u.id} className="border-t border-slate-800">
                <td className="px-4 py-2 text-slate-200">{u.email}</td>
                <td className="px-4 py-2"><input defaultValue={u.name} onBlur={(e) => update(u, { name: e.target.value })} className="bg-transparent border border-slate-700 rounded px-2 py-1 text-white text-sm" /></td>
                <td className="px-4 py-2"><select defaultValue={u.role} onChange={(e) => update(u, { role: e.target.value })} className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white text-sm"><option value="super_admin">super_admin</option><option value="editor">editor</option><option value="viewer">viewer</option></select></td>
                <td className="px-4 py-2"><input type="checkbox" defaultChecked={u.isActive} onChange={(e) => update(u, { isActive: e.target.checked })} /></td>
                <td className="px-4 py-2 text-slate-400 text-xs">{u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : "—"}</td>
                <td className="px-4 py-2 text-right"><button onClick={() => del(u.id)} className={btnDanger}>×</button></td>
              </tr>
            ))}
            {items.length === 0 && !error && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-500">Loading…</td></tr>}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
