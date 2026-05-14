import { useEffect, useState } from "react";
import { api } from "../api";
import { AdminLayout, PageHeader, btnPrimary, btnDanger, inputCls, labelCls } from "../AdminLayout";

interface Cat { id: number; slug: string; name: string; description: string; sortOrder: number }
interface Tag { id: number; slug: string; name: string }

function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 120);
}

export function BlogTaxonomyPage() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [draftCat, setDraftCat] = useState<Partial<Cat>>({ name: "", slug: "", description: "", sortOrder: 0 });
  const [draftTag, setDraftTag] = useState<Partial<Tag>>({ name: "", slug: "" });

  async function load() {
    const c = await api.get<{ categories: Cat[] }>("/admin/blog-taxonomy/categories");
    const t = await api.get<{ tags: Tag[] }>("/admin/blog-taxonomy/tags");
    setCats(c.categories); setTags(t.tags);
  }
  useEffect(() => { load(); }, []);

  async function addCat() {
    if (!draftCat.name) return;
    await api.post("/admin/blog-taxonomy/categories", { ...draftCat, slug: draftCat.slug || slugify(draftCat.name) });
    setDraftCat({ name: "", slug: "", description: "", sortOrder: 0 }); load();
  }
  async function addTag() {
    if (!draftTag.name) return;
    await api.post("/admin/blog-taxonomy/tags", { ...draftTag, slug: draftTag.slug || slugify(draftTag.name) });
    setDraftTag({ name: "", slug: "" }); load();
  }
  async function delCat(id: number) { if (!confirm("Delete category?")) return; await api.del(`/admin/blog-taxonomy/categories/${id}`); load(); }
  async function delTag(id: number) { if (!confirm("Delete tag?")) return; await api.del(`/admin/blog-taxonomy/tags/${id}`); load(); }

  return (
    <AdminLayout>
      <PageHeader title="Blog taxonomy" />
      <p className="text-sm text-slate-400 mb-6">Categories and tags shared across blog posts. Posts still use free-text for backwards compatibility — picking from these gives you consistent slugs and listing pages.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Categories</h2>
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-4 space-y-3">
            <div><label className={labelCls}>Name</label><input value={draftCat.name || ""} onChange={(e) => setDraftCat((p) => ({ ...p, name: e.target.value }))} className={inputCls} /></div>
            <div><label className={labelCls}>Slug (auto if blank)</label><input value={draftCat.slug || ""} onChange={(e) => setDraftCat((p) => ({ ...p, slug: e.target.value }))} className={inputCls} /></div>
            <div><label className={labelCls}>Description</label><textarea value={draftCat.description || ""} onChange={(e) => setDraftCat((p) => ({ ...p, description: e.target.value }))} rows={2} className={inputCls} /></div>
            <button onClick={addCat} className={btnPrimary}>Add category</button>
          </div>
          <div className="space-y-2">
            {cats.map((c) => (
              <div key={c.id} className="bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-2 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="text-white text-sm">{c.name}</div>
                  <div className="text-xs text-slate-500 font-mono">{c.slug}</div>
                </div>
                <button onClick={() => delCat(c.id)} className={btnDanger}>×</button>
              </div>
            ))}
            {cats.length === 0 && <div className="text-slate-500 text-sm">No categories.</div>}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Tags</h2>
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-4 space-y-3">
            <div><label className={labelCls}>Name</label><input value={draftTag.name || ""} onChange={(e) => setDraftTag((p) => ({ ...p, name: e.target.value }))} className={inputCls} /></div>
            <div><label className={labelCls}>Slug (auto if blank)</label><input value={draftTag.slug || ""} onChange={(e) => setDraftTag((p) => ({ ...p, slug: e.target.value }))} className={inputCls} /></div>
            <button onClick={addTag} className={btnPrimary}>Add tag</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <div key={t.id} className="bg-slate-900/60 border border-slate-800 rounded-full px-3 py-1 flex items-center gap-2 text-sm">
                <span className="text-white">{t.name}</span>
                <button onClick={() => delTag(t.id)} className="text-red-400 hover:text-red-300 text-xs">×</button>
              </div>
            ))}
            {tags.length === 0 && <div className="text-slate-500 text-sm">No tags.</div>}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
