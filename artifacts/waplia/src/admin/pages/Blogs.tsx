import { useEffect, useState } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { api } from "../api";
import { AdminLayout, PageHeader, btnGhost, btnPrimary, btnDanger, inputCls, labelCls } from "../AdminLayout";
import { MarkdownEditor } from "../MarkdownEditor";

interface Blog {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: string;
  isPublished: boolean;
  publishedAt: string;
  scheduledAt: string | null;
  showToc: boolean;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  readingMinutes: number;
}

interface Cat { id: number; slug: string; name: string }
interface Tag { id: number; slug: string; name: string }

function toLocalInput(d: string | null | undefined): string {
  if (!d) return "";
  // datetime-local needs YYYY-MM-DDTHH:MM in local time
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
}

export function BlogsList() {
  const [items, setItems] = useState<Blog[]>([]);
  const [q, setQ] = useState("");
  useEffect(() => { api.get<{ blogs: Blog[] }>("/admin/blogs").then((d) => setItems(d.blogs)); }, []);
  const filtered = q ? items.filter((b) => (b.title + " " + b.slug + " " + (b.category || "")).toLowerCase().includes(q.toLowerCase())) : items;
  return (
    <AdminLayout>
      <PageHeader title="Blogs" action={<Link href="/khandelwalservicemain/blogs/new" className={btnPrimary}>+ New post</Link>} />
      <input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} className={`${inputCls} max-w-md mb-4`} />
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 text-xs uppercase text-slate-400">
            <tr><th className="text-left px-4 py-2">Title</th><th className="text-left px-4 py-2">Slug</th><th className="text-left px-4 py-2">Category</th><th className="text-left px-4 py-2">Status</th><th className="text-left px-4 py-2">Published</th></tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.id} className="border-t border-slate-800 hover:bg-slate-800/40">
                <td className="px-4 py-2"><Link href={`/khandelwalservicemain/blogs/${b.id}`} className="text-cyan-300 hover:underline">{b.title}</Link></td>
                <td className="px-4 py-2 text-slate-400 text-xs">{b.slug}</td>
                <td className="px-4 py-2 text-slate-400">{b.category || "—"}</td>
                <td className="px-4 py-2"><span className={`px-2 py-0.5 rounded text-xs ${b.isPublished ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-400"}`}>{b.isPublished ? "Published" : "Draft"}</span></td>
                <td className="px-4 py-2 text-slate-400">{b.publishedAt ? new Date(b.publishedAt).toLocaleDateString() : "—"}</td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">No blog posts.</td></tr>}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

const empty: Partial<Blog> = { title: "", slug: "", excerpt: "", content: "", coverImage: "", category: "", tags: [], author: "Waplia Team", isPublished: true, scheduledAt: null, showToc: false, metaTitle: "", metaDescription: "", ogImage: "", readingMinutes: 5 };

export function BlogEditor() {
  const [, params] = useRoute<{ id: string }>("/khandelwalservicemain/blogs/:id");
  const [, navigate] = useLocation();
  const isNew = params?.id === "new";
  const [b, setB] = useState<Partial<Blog>>(empty);
  const [tagsInput, setTagsInput] = useState("");
  const [scheduledLocal, setScheduledLocal] = useState("");
  const [cats, setCats] = useState<Cat[]>([]);
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get<{ categories: Cat[] }>("/admin/blog-taxonomy/categories").then((d) => setCats(d.categories)).catch(() => {});
    api.get<{ tags: Tag[] }>("/admin/blog-taxonomy/tags").then((d) => setAllTags(d.tags)).catch(() => {});
  }, []);

  useEffect(() => {
    if (isNew) return;
    api.get<{ blog: Blog }>(`/admin/blogs/${params?.id}`).then((d) => {
      setB(d.blog);
      setTagsInput((d.blog.tags || []).join(", "));
      setScheduledLocal(toLocalInput(d.blog.scheduledAt));
    });
  }, [params?.id, isNew]);

  function set<K extends keyof Blog>(k: K, v: Blog[K]) { setB((p) => ({ ...p, [k]: v })); }

  async function save() {
    setSaving(true); setError("");
    try {
      const tags = tagsInput.split(",").map((s) => s.trim()).filter(Boolean);
      const scheduledAt = scheduledLocal ? new Date(scheduledLocal).toISOString() : null;
      const payload = { ...b, tags, scheduledAt };
      if (isNew) {
        const { blog } = await api.post<{ blog: Blog }>("/admin/blogs", payload);
        navigate(`/khandelwalservicemain/blogs/${blog.id}`);
      } else {
        await api.patch(`/admin/blogs/${params?.id}`, payload);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally { setSaving(false); }
  }

  async function del() {
    if (!confirm("Delete this post?")) return;
    await api.del(`/admin/blogs/${params?.id}`);
    navigate("/khandelwalservicemain/blogs");
  }

  return (
    <AdminLayout>
      <PageHeader title={isNew ? "New blog post" : "Edit blog post"} action={
        <div className="flex gap-2">
          <Link href="/khandelwalservicemain/blogs" className={btnGhost}>Cancel</Link>
          {!isNew && <button onClick={del} className={btnDanger}>Delete</button>}
          <button onClick={save} disabled={saving} className={btnPrimary}>{saving ? "Saving…" : "Save"}</button>
        </div>
      } />
      {error && <div className="mb-4 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">{error}</div>}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div><label className={labelCls}>Title</label><input value={b.title || ""} onChange={(e) => set("title", e.target.value)} className={inputCls} /></div>
          <div><label className={labelCls}>Slug</label><input value={b.slug || ""} onChange={(e) => set("slug", e.target.value)} className={inputCls} /></div>
          <div><label className={labelCls}>Excerpt</label><textarea value={b.excerpt || ""} onChange={(e) => set("excerpt", e.target.value)} rows={2} className={inputCls} /></div>
          <div><label className={labelCls}>Content (Markdown)</label><MarkdownEditor value={b.content || ""} onChange={(v) => set("content", v)} /></div>
        </div>
        <div className="space-y-4">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!b.isPublished} onChange={(e) => set("isPublished", e.target.checked)} />
              <span className="text-slate-200">Published</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!b.showToc} onChange={(e) => set("showToc", e.target.checked)} />
              <span className="text-slate-200">Show table of contents</span>
            </label>
            <div>
              <label className={labelCls}>Schedule for (optional)</label>
              <input type="datetime-local" value={scheduledLocal} onChange={(e) => setScheduledLocal(e.target.value)} className={inputCls} />
              {scheduledLocal && <p className="text-[11px] text-amber-300 mt-1">Will be hidden from the public site until this time.</p>}
            </div>
            <div><label className={labelCls}>Cover image URL</label><input value={b.coverImage || ""} onChange={(e) => set("coverImage", e.target.value)} className={inputCls} /></div>
            <div>
              <label className={labelCls}>Category</label>
              <input value={b.category || ""} onChange={(e) => set("category", e.target.value)} list="blog-cat-list" className={inputCls} />
              <datalist id="blog-cat-list">
                {cats.map((c) => <option key={c.id} value={c.name} />)}
              </datalist>
            </div>
            <div>
              <label className={labelCls}>Tags (comma-separated)</label>
              <input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} className={inputCls} />
              {allTags.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1 max-h-20 overflow-auto">
                  {allTags.slice(0, 30).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        const cur = tagsInput.split(",").map((s) => s.trim()).filter(Boolean);
                        if (!cur.includes(t.name)) setTagsInput([...cur, t.name].join(", "));
                      }}
                      className="text-[10px] px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded hover:bg-slate-700"
                    >
                      +{t.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div><label className={labelCls}>Author</label><input value={b.author || ""} onChange={(e) => set("author", e.target.value)} className={inputCls} /></div>
            <div><label className={labelCls}>Reading minutes</label><input type="number" value={b.readingMinutes ?? 5} onChange={(e) => set("readingMinutes", Number(e.target.value))} className={inputCls} /></div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">SEO</h3>
            <div><label className={labelCls}>Meta title</label><input value={b.metaTitle || ""} onChange={(e) => set("metaTitle", e.target.value)} className={inputCls} /></div>
            <div><label className={labelCls}>Meta description</label><textarea value={b.metaDescription || ""} onChange={(e) => set("metaDescription", e.target.value)} rows={3} className={inputCls} /></div>
            <div><label className={labelCls}>OG image URL</label><input value={b.ogImage || ""} onChange={(e) => set("ogImage", e.target.value)} className={inputCls} /></div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
