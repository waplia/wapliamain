import { useEffect, useState } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { api } from "../api";
import { AdminLayout, PageHeader, btnGhost, btnPrimary, btnDanger, inputCls, labelCls } from "../AdminLayout";

interface CmsPageRow {
  id: number;
  kind: string;
  slug: string;
  title: string;
  isPublished: boolean;
  source: string;
  sortOrder: number;
  updatedAt: string;
}

interface Section {
  heading: string;
  paragraphs: string[];
  items: string[];
}

interface Faq {
  question: string;
  answer: string;
}

interface CmsPage {
  id: number;
  kind: string;
  slug: string;
  title: string;
  h1: string;
  description: string;
  hero: string;
  intro: string[];
  sections: Section[];
  faqs: Faq[];
  groupName: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  isPublished: boolean;
  sortOrder: number;
  source: string;
}

const KIND_LABEL: Record<string, { single: string; plural: string; previewHref: (slug: string) => string }> = {
  service: { single: "Service", plural: "Services", previewHref: (s) => `/services/${s}` },
  industry: { single: "Industry", plural: "Industries", previewHref: (s) => `/industries/${s}` },
  trending: { single: "Trending solution", plural: "Trending solutions", previewHref: (s) => `/trending-solutions/${s}` },
  hire: { single: "Hire page", plural: "Hire pages", previewHref: (s) => `/hire/${s}` },
};

function buildList(kind: string) {
  return function CmsList() {
    const meta = KIND_LABEL[kind];
    const [items, setItems] = useState<CmsPageRow[]>([]);
    const [q, setQ] = useState("");
    const [reseeding, setReseeding] = useState(false);
    const [seedMsg, setSeedMsg] = useState("");

    async function load() {
      const d = await api.get<{ pages: CmsPageRow[] }>(`/admin/cms/${kind}`);
      setItems(d.pages);
    }
    useEffect(() => { load(); }, []);

    async function reseed() {
      setReseeding(true); setSeedMsg("");
      try {
        const r = await api.post<{ ok: boolean; result: { cmsInserted: Record<string, number>; cmsTouched: Record<string, number> } }>("/admin/seed/cms", {});
        setSeedMsg(`Inserted ${r.result.cmsInserted[kind] || 0} new · refreshed ${r.result.cmsTouched[kind] || 0} existing`);
        load();
      } catch (e) {
        setSeedMsg(e instanceof Error ? e.message : "Re-seed failed");
      } finally { setReseeding(false); }
    }

    const filtered = q ? items.filter((i) => (i.title + " " + i.slug).toLowerCase().includes(q.toLowerCase())) : items;
    return (
      <AdminLayout>
        <PageHeader
          title={meta.plural}
          action={
            <div className="flex gap-2">
              <button onClick={reseed} disabled={reseeding} className={btnGhost}>{reseeding ? "Re-seeding…" : "Re-import from JSON"}</button>
              <Link href={`/khandelwalservicemain/cms/${kind}/new`} className={btnPrimary}>+ New</Link>
            </div>
          }
        />
        {seedMsg && <div className="mb-3 text-xs text-slate-300 bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-2">{seedMsg}</div>}
        <input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} className={`${inputCls} max-w-md mb-4`} />
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-900 text-xs uppercase text-slate-400">
              <tr>
                <th className="text-left px-4 py-2">Title</th>
                <th className="text-left px-4 py-2">Slug</th>
                <th className="text-left px-4 py-2">Source</th>
                <th className="text-left px-4 py-2">Status</th>
                <th className="text-left px-4 py-2">Updated</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className="border-t border-slate-800 hover:bg-slate-800/40">
                  <td className="px-4 py-2"><Link href={`/khandelwalservicemain/cms/${kind}/${b.id}`} className="text-cyan-300 hover:underline">{b.title}</Link></td>
                  <td className="px-4 py-2 text-slate-400 text-xs font-mono">{b.slug}</td>
                  <td className="px-4 py-2 text-slate-400 text-xs">{b.source}</td>
                  <td className="px-4 py-2"><span className={`px-2 py-0.5 rounded text-xs ${b.isPublished ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-400"}`}>{b.isPublished ? "Published" : "Draft"}</span></td>
                  <td className="px-4 py-2 text-slate-400 text-xs">{new Date(b.updatedAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">No {meta.plural.toLowerCase()} yet.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 mt-3">
          Editing here overrides the bundled static JSON for the public {meta.plural.toLowerCase()} pages. Use <em>Re-import</em> after a content scrape to load any new slugs (existing pages are not overwritten).
        </p>
      </AdminLayout>
    );
  };
}

const emptyPage: Partial<CmsPage> = {
  slug: "", title: "", h1: "", description: "", hero: "",
  intro: [], sections: [], faqs: [],
  groupName: "", metaTitle: "", metaDescription: "", ogImage: "",
  isPublished: true, sortOrder: 0, source: "manual",
};

function buildEditor(kind: string) {
  return function CmsEdit() {
    const [, params] = useRoute<{ id: string }>(`/khandelwalservicemain/cms/${kind}/:id`);
    const [, navigate] = useLocation();
    const meta = KIND_LABEL[kind];
    const isNew = params?.id === "new";
    const [p, setP] = useState<Partial<CmsPage>>(emptyPage);
    const [introText, setIntroText] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [previewToken, setPreviewToken] = useState<string>("");

    useEffect(() => {
      if (isNew) return;
      api.get<{ page: CmsPage; previewToken?: string }>(`/admin/cms/${kind}/${params?.id}`).then((d) => {
        setP(d.page);
        setIntroText((d.page.intro || []).join("\n\n"));
        if (d.previewToken) setPreviewToken(d.previewToken);
      });
    }, [params?.id, isNew]);

    function set<K extends keyof CmsPage>(k: K, v: CmsPage[K]) { setP((prev) => ({ ...prev, [k]: v })); }

    function updateSection(idx: number, patch: Partial<Section>) {
      const next = (p.sections || []).map((s, i) => (i === idx ? { ...s, ...patch } : s));
      set("sections", next);
    }
    function addSection() { set("sections", [...(p.sections || []), { heading: "", paragraphs: [], items: [] }]); }
    function removeSection(idx: number) { set("sections", (p.sections || []).filter((_, i) => i !== idx)); }

    function updateFaq(idx: number, patch: Partial<Faq>) {
      const next = (p.faqs || []).map((f, i) => (i === idx ? { ...f, ...patch } : f));
      set("faqs", next);
    }
    function addFaq() { set("faqs", [...(p.faqs || []), { question: "", answer: "" }]); }
    function removeFaq(idx: number) { set("faqs", (p.faqs || []).filter((_, i) => i !== idx)); }

    async function save() {
      setSaving(true); setError("");
      try {
        const intro = introText.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
        const payload = { ...p, intro, source: "manual" };
        if (isNew) {
          const r = await api.post<{ page: CmsPage; previewToken?: string }>(`/admin/cms/${kind}`, payload);
          if (r.previewToken) setPreviewToken(r.previewToken);
          navigate(`/khandelwalservicemain/cms/${kind}/${r.page.id}`);
        } else {
          const r = await api.patch<{ page: CmsPage; previewToken?: string }>(`/admin/cms/${kind}/${params?.id}`, payload);
          if (r.previewToken) setPreviewToken(r.previewToken);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Save failed");
      } finally { setSaving(false); }
    }

    async function del() {
      if (!confirm(`Delete this ${meta.single.toLowerCase()}?`)) return;
      await api.del(`/admin/cms/${kind}/${params?.id}`);
      navigate(`/khandelwalservicemain/cms/${kind}`);
    }

    return (
      <AdminLayout>
        <PageHeader
          title={isNew ? `New ${meta.single.toLowerCase()}` : `Edit ${meta.single.toLowerCase()}`}
          action={
            <div className="flex gap-2">
              {!isNew && p.slug && (
                <a
                  href={`${meta.previewHref(p.slug)}${!p.isPublished && previewToken ? `?preview=${previewToken}` : ""}`}
                  target="_blank"
                  rel="noreferrer"
                  className={btnGhost}
                  title={!p.isPublished && previewToken ? "Draft preview link (token expires in 30 min)" : "Open public page"}
                >↗ Preview</a>
              )}
              <Link href={`/khandelwalservicemain/cms/${kind}`} className={btnGhost}>Cancel</Link>
              {!isNew && <button onClick={del} className={btnDanger}>Delete</button>}
              <button onClick={save} disabled={saving} className={btnPrimary}>{saving ? "Saving…" : "Save"}</button>
            </div>
          }
        />
        {error && <div className="mb-4 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">{error}</div>}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div><label className={labelCls}>Title</label><input value={p.title || ""} onChange={(e) => set("title", e.target.value)} className={inputCls} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className={labelCls}>Slug</label><input value={p.slug || ""} onChange={(e) => set("slug", e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>H1</label><input value={p.h1 || ""} onChange={(e) => set("h1", e.target.value)} className={inputCls} /></div>
            </div>
            <div><label className={labelCls}>Hero subtitle / one-liner</label><input value={p.hero || ""} onChange={(e) => set("hero", e.target.value)} className={inputCls} /></div>
            <div><label className={labelCls}>Intro paragraphs (separate with blank line)</label><textarea value={introText} onChange={(e) => setIntroText(e.target.value)} rows={5} className={inputCls} /></div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-white">Sections</h3>
                <button onClick={addSection} className={btnGhost}>+ Add section</button>
              </div>
              <div className="space-y-3">
                {(p.sections || []).map((s, i) => (
                  <div key={i} className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-2">
                      <input value={s.heading} placeholder="Heading" onChange={(e) => updateSection(i, { heading: e.target.value })} className={`${inputCls} font-semibold`} />
                      <button onClick={() => removeSection(i)} className={`${btnDanger} ml-2`}>×</button>
                    </div>
                    <textarea
                      value={s.paragraphs.join("\n\n")}
                      placeholder="Paragraphs (separate with blank line)"
                      rows={3}
                      onChange={(e) => updateSection(i, { paragraphs: e.target.value.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean) })}
                      className={`${inputCls} mb-2`}
                    />
                    <textarea
                      value={s.items.join("\n")}
                      placeholder="Bullet items (one per line)"
                      rows={3}
                      onChange={(e) => updateSection(i, { items: e.target.value.split("\n").map((x) => x.trim()).filter(Boolean) })}
                      className={`${inputCls} font-mono text-xs`}
                    />
                  </div>
                ))}
                {(p.sections || []).length === 0 && <p className="text-xs text-slate-500">No sections yet — add one to start building the page body.</p>}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-white">FAQs (in-page)</h3>
                <button onClick={addFaq} className={btnGhost}>+ Add FAQ</button>
              </div>
              <div className="space-y-3">
                {(p.faqs || []).map((f, i) => (
                  <div key={i} className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-2">
                      <input value={f.question} placeholder="Question" onChange={(e) => updateFaq(i, { question: e.target.value })} className={`${inputCls} font-semibold`} />
                      <button onClick={() => removeFaq(i)} className={`${btnDanger} ml-2`}>×</button>
                    </div>
                    <textarea value={f.answer} placeholder="Answer" rows={3} onChange={(e) => updateFaq(i, { answer: e.target.value })} className={inputCls} />
                  </div>
                ))}
                {(p.faqs || []).length === 0 && <p className="text-xs text-slate-500">No FAQs — falls back to the auto-generated FAQ block on the public page.</p>}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={!!p.isPublished} onChange={(e) => set("isPublished", e.target.checked)} />
                <span className="text-slate-200">Published</span>
              </label>
              <div><label className={labelCls}>Description (used as fallback meta)</label><textarea value={p.description || ""} onChange={(e) => set("description", e.target.value)} rows={3} className={inputCls} /></div>
              <div><label className={labelCls}>Group / category (optional)</label><input value={p.groupName || ""} onChange={(e) => set("groupName", e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Sort order</label><input type="number" value={p.sortOrder ?? 0} onChange={(e) => set("sortOrder", Number(e.target.value))} className={inputCls} /></div>
              <div className="text-[11px] text-slate-500">Source: <code className="text-cyan-300">{p.source || "manual"}</code></div>
            </div>
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
              <h3 className="text-sm font-semibold text-white">SEO</h3>
              <div><label className={labelCls}>Meta title</label><input value={p.metaTitle || ""} onChange={(e) => set("metaTitle", e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Meta description</label><textarea value={p.metaDescription || ""} onChange={(e) => set("metaDescription", e.target.value)} rows={3} className={inputCls} /></div>
              <div><label className={labelCls}>OG image URL</label><input value={p.ogImage || ""} onChange={(e) => set("ogImage", e.target.value)} className={inputCls} /></div>
            </div>
          </div>
        </div>
      </AdminLayout>
    );
  };
}

export const ServicesList = buildList("service");
export const ServiceEditor = buildEditor("service");
export const IndustriesList = buildList("industry");
export const IndustryEditor = buildEditor("industry");
export const TrendingList = buildList("trending");
export const TrendingEditor = buildEditor("trending");
export const HireList = buildList("hire");
export const HireEditor = buildEditor("hire");
