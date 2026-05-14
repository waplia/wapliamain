import { useEffect, useState } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { api } from "../api";
import { AdminLayout, PageHeader, btnPrimary, btnGhost, btnDanger, inputCls, labelCls } from "../AdminLayout";
import { MarkdownEditor } from "../MarkdownEditor";

interface Page {
  id: number; slug: string; title: string; description: string; content: string;
  isPublished: boolean; showInMenu: boolean; metaTitle: string; metaDescription: string; ogImage: string;
}
const empty: Partial<Page> = { slug: "", title: "", description: "", content: "", isPublished: true, showInMenu: false, metaTitle: "", metaDescription: "", ogImage: "" };

export function PagesList() {
  const [items, setItems] = useState<Page[]>([]);
  useEffect(() => { api.get<{ pages: Page[] }>("/admin/pages").then((d) => setItems(d.pages)); }, []);
  return (
    <AdminLayout>
      <PageHeader title="Pages" action={<Link href="/khandelwalservicemain/pages/new" className={btnPrimary}>+ New page</Link>} />
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 text-xs uppercase text-slate-400"><tr><th className="text-left px-4 py-2">Title</th><th className="text-left px-4 py-2">Slug</th><th className="text-left px-4 py-2">Status</th></tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id} className="border-t border-slate-800 hover:bg-slate-800/40">
                <td className="px-4 py-2"><Link href={`/khandelwalservicemain/pages/${p.id}`} className="text-cyan-300 hover:underline">{p.title}</Link></td>
                <td className="px-4 py-2 text-slate-400 text-xs">/{p.slug}</td>
                <td className="px-4 py-2"><span className={`px-2 py-0.5 rounded text-xs ${p.isPublished ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-400"}`}>{p.isPublished ? "Published" : "Draft"}</span></td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={3} className="px-4 py-8 text-center text-slate-500">No custom pages yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export function PageEditor() {
  const [, params] = useRoute<{ id: string }>("/khandelwalservicemain/pages/:id");
  const [, navigate] = useLocation();
  const isNew = params?.id === "new";
  const [p, setP] = useState<Partial<Page>>(empty);
  const [error, setError] = useState("");
  useEffect(() => { if (!isNew) api.get<{ page: Page }>(`/admin/pages/${params?.id}`).then((d) => setP(d.page)); }, [params?.id, isNew]);
  function set<K extends keyof Page>(k: K, v: Page[K]) { setP((prev) => ({ ...prev, [k]: v })); }
  async function save() {
    setError("");
    try {
      if (isNew) { const { page } = await api.post<{ page: Page }>("/admin/pages", p); navigate(`/khandelwalservicemain/pages/${page.id}`); }
      else await api.patch(`/admin/pages/${params?.id}`, p);
    } catch (e) { setError(e instanceof Error ? e.message : "Save failed"); }
  }
  async function del() { if (!confirm("Delete this page?")) return; await api.del(`/admin/pages/${params?.id}`); navigate("/khandelwalservicemain/pages"); }
  return (
    <AdminLayout>
      <PageHeader title={isNew ? "New page" : "Edit page"} action={
        <div className="flex gap-2">
          <Link href="/khandelwalservicemain/pages" className={btnGhost}>Cancel</Link>
          {!isNew && <button onClick={del} className={btnDanger}>Delete</button>}
          <button onClick={save} className={btnPrimary}>Save</button>
        </div>
      } />
      {error && <div className="mb-4 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">{error}</div>}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div><label className={labelCls}>Title</label><input value={p.title || ""} onChange={(e) => set("title", e.target.value)} className={inputCls} /></div>
          <div><label className={labelCls}>Slug</label><input value={p.slug || ""} onChange={(e) => set("slug", e.target.value)} className={inputCls} /></div>
          <div><label className={labelCls}>Description</label><textarea value={p.description || ""} onChange={(e) => set("description", e.target.value)} rows={2} className={inputCls} /></div>
          <div><label className={labelCls}>Content (Markdown)</label><MarkdownEditor value={p.content || ""} onChange={(v) => set("content", v)} /></div>
        </div>
        <div className="space-y-4">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!p.isPublished} onChange={(e) => set("isPublished", e.target.checked)} /><span>Published</span></label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!p.showInMenu} onChange={(e) => set("showInMenu", e.target.checked)} /><span>Show in menus</span></label>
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
}
