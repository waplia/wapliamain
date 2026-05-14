import { useEffect, useState } from "react";
import { Link } from "wouter";
import { api } from "../api";
import { AdminLayout, PageHeader } from "../AdminLayout";

interface Stats {
  counts: {
    leads: number;
    newLeads: number;
    blogs: number;
    scheduledBlogs: number;
    pages: number;
    testimonials: number;
    faqs: number;
    services: number;
    industries: number;
    trending: number;
    hire: number;
    media: number;
  };
  audit: {
    overridesCount: number;
    missingTitle: number;
    missingDescription: number;
    titleTooShort: number;
    titleTooLong: number;
    descriptionTooShort: number;
    descriptionTooLong: number;
    noindex: number;
    missingCanonical: number;
  };
  recentLeads: Array<{ id: number; name: string; email: string; subject: string; status: string; createdAt: string }>;
}

export function Dashboard() {
  const [data, setData] = useState<Stats | null>(null);
  useEffect(() => {
    api.get<Stats>("/admin/dashboard").then(setData).catch(() => setData(null));
  }, []);

  return (
    <AdminLayout>
      <PageHeader title="Dashboard" />
      {!data ? (
        <div className="text-slate-400">Loading…</div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card label="Leads" value={data.counts.leads} accent="from-cyan-500 to-blue-600" href="/admin/leads" />
            <Card label="New leads" value={data.counts.newLeads} accent="from-emerald-500 to-teal-600" href="/admin/leads" />
            <Card label="Blog posts" value={data.counts.blogs} accent="from-fuchsia-500 to-pink-600" href="/admin/blogs" sub={data.counts.scheduledBlogs ? `${data.counts.scheduledBlogs} scheduled` : undefined} />
            <Card label="Pages" value={data.counts.pages} accent="from-amber-500 to-orange-600" href="/admin/pages" />
            <Card label="Services" value={data.counts.services} accent="from-violet-500 to-purple-600" href="/admin/cms/service" />
            <Card label="Industries" value={data.counts.industries} accent="from-pink-500 to-rose-600" href="/admin/cms/industry" />
            <Card label="Trending" value={data.counts.trending} accent="from-sky-500 to-cyan-600" href="/admin/cms/trending" />
            <Card label="Hire pages" value={data.counts.hire} accent="from-lime-500 to-green-600" href="/admin/cms/hire" />
            <Card label="Testimonials" value={data.counts.testimonials} accent="from-orange-500 to-red-600" href="/admin/testimonials" />
            <Card label="FAQs" value={data.counts.faqs} accent="from-rose-500 to-red-600" href="/admin/faqs" />
            <Card label="Media" value={data.counts.media} accent="from-indigo-500 to-violet-600" href="/admin/media" />
            <Card label="SEO overrides" value={data.audit.overridesCount} accent="from-teal-500 to-emerald-600" href="/admin/seo" />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold text-white mb-3">SEO audit summary</h2>
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2 text-sm">
                <AuditRow label="Missing title" value={data.audit.missingTitle} bad />
                <AuditRow label="Missing description" value={data.audit.missingDescription} bad />
                <AuditRow label="Title too short (<30)" value={data.audit.titleTooShort} />
                <AuditRow label="Title too long (>60)" value={data.audit.titleTooLong} />
                <AuditRow label="Description too short (<70)" value={data.audit.descriptionTooShort} />
                <AuditRow label="Description too long (>160)" value={data.audit.descriptionTooLong} />
                <AuditRow label="Missing canonical" value={data.audit.missingCanonical} />
                <AuditRow label="noindex flagged" value={data.audit.noindex} />
                <Link href="/admin/seo" className="block mt-3 text-cyan-300 text-xs hover:underline">Open SEO overrides →</Link>
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white mb-3">Recent leads</h2>
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-slate-900 text-xs uppercase text-slate-400">
                    <tr><th className="text-left px-4 py-2">Name</th><th className="text-left px-4 py-2">Subject</th><th className="text-left px-4 py-2">Status</th></tr>
                  </thead>
                  <tbody>
                    {data.recentLeads.map((l) => (
                      <tr key={l.id} className="border-t border-slate-800 hover:bg-slate-800/40">
                        <td className="px-4 py-2"><Link href={`/admin/leads/${l.id}`} className="text-cyan-300 hover:underline">{l.name}</Link></td>
                        <td className="px-4 py-2 text-slate-300 truncate max-w-xs">{l.subject || "—"}</td>
                        <td className="px-4 py-2"><span className="px-2 py-0.5 rounded text-xs bg-slate-800 text-slate-300">{l.status}</span></td>
                      </tr>
                    ))}
                    {data.recentLeads.length === 0 && (
                      <tr><td colSpan={3} className="px-4 py-8 text-center text-slate-500">No leads yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}

function Card({ label, value, accent, href, sub }: { label: string; value: number; accent: string; href?: string; sub?: string }) {
  const inner = (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-slate-700 transition">
      <div className={`inline-block h-1.5 w-10 rounded-full bg-gradient-to-r ${accent} mb-3`} />
      <div className="text-3xl font-bold text-white">{value}</div>
      <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">{label}</div>
      {sub && <div className="text-[11px] text-amber-300 mt-1">{sub}</div>}
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

function AuditRow({ label, value, bad }: { label: string; value: number; bad?: boolean }) {
  const tone = value === 0 ? "text-emerald-300" : bad ? "text-red-300" : "text-amber-300";
  return (
    <div className="flex justify-between items-center">
      <span className="text-slate-400">{label}</span>
      <span className={`font-mono font-semibold ${tone}`}>{value}</span>
    </div>
  );
}
