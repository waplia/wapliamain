import { useEffect, useState } from "react";
import { Link } from "wouter";
import { api } from "../api";
import { AdminLayout, PageHeader } from "../AdminLayout";

interface Finding { entity: string; id: number; slug: string; title: string; issues: string[] }
interface Activity { id: number; type: string; title: string | null; at: string }

interface Stats {
  counts: {
    leads: number; newLeads: number; blogs: number; scheduledBlogs: number;
    pages: number; testimonials: number; faqs: number; services: number;
    industries: number; trending: number; hire: number; media: number;
  };
  audit: {
    overridesCount: number; auditedEntities: number; issuesCount: number;
    missingTitle: number; missingDescription: number; titleLength: number;
    descriptionLength: number; missingOgImage: number; noindexOverrides: number;
    findings: Finding[];
  };
  recentLeads: Array<{ id: number; name: string; email: string; subject: string; status: string; createdAt: string }>;
  recentActivity: Activity[];
}

const TYPE_HREF: Record<string, (id: number) => string> = {
  lead: (id) => `/khandelwalservicemain/leads/${id}`,
  blog: (id) => `/khandelwalservicemain/blogs/${id}`,
  page: (id) => `/khandelwalservicemain/pages/${id}`,
  service: (id) => `/khandelwalservicemain/cms/service/${id}`,
  industry: (id) => `/khandelwalservicemain/cms/industry/${id}`,
  trending: (id) => `/khandelwalservicemain/cms/trending/${id}`,
  hire: (id) => `/khandelwalservicemain/cms/hire/${id}`,
};

export function Dashboard() {
  const [data, setData] = useState<Stats | null>(null);
  useEffect(() => { api.get<Stats>("/admin/dashboard").then(setData).catch(() => setData(null)); }, []);

  return (
    <AdminLayout>
      <PageHeader title="Dashboard" action={<a href="/api/admin/sitemap/xml" target="_blank" rel="noreferrer" className="text-xs px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200">Preview sitemap.xml</a>} />
      {!data ? <div className="text-slate-400">Loading…</div> : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card label="Leads" value={data.counts.leads} accent="from-cyan-500 to-blue-600" href="/khandelwalservicemain/leads" />
            <Card label="New leads" value={data.counts.newLeads} accent="from-emerald-500 to-teal-600" href="/khandelwalservicemain/leads" />
            <Card label="Blog posts" value={data.counts.blogs} accent="from-fuchsia-500 to-pink-600" href="/khandelwalservicemain/blogs" sub={data.counts.scheduledBlogs ? `${data.counts.scheduledBlogs} scheduled` : undefined} />
            <Card label="Pages" value={data.counts.pages} accent="from-amber-500 to-orange-600" href="/khandelwalservicemain/pages" />
            <Card label="Services" value={data.counts.services} accent="from-violet-500 to-purple-600" href="/khandelwalservicemain/cms/service" />
            <Card label="Industries" value={data.counts.industries} accent="from-pink-500 to-rose-600" href="/khandelwalservicemain/cms/industry" />
            <Card label="Trending" value={data.counts.trending} accent="from-sky-500 to-cyan-600" href="/khandelwalservicemain/cms/trending" />
            <Card label="Hire pages" value={data.counts.hire} accent="from-lime-500 to-green-600" href="/khandelwalservicemain/cms/hire" />
            <Card label="Testimonials" value={data.counts.testimonials} accent="from-orange-500 to-red-600" href="/khandelwalservicemain/testimonials" />
            <Card label="FAQs" value={data.counts.faqs} accent="from-rose-500 to-red-600" href="/khandelwalservicemain/faqs" />
            <Card label="Media" value={data.counts.media} accent="from-indigo-500 to-violet-600" href="/khandelwalservicemain/media" />
            <Card label="SEO overrides" value={data.audit.overridesCount} accent="from-teal-500 to-emerald-600" href="/khandelwalservicemain/seo" />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold text-white mb-3">SEO audit summary <span className="text-xs font-normal text-slate-500">({data.audit.auditedEntities} entities scanned)</span></h2>
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2 text-sm">
                <AuditRow label="Pages with issues" value={data.audit.issuesCount} bad />
                <AuditRow label="Missing title" value={data.audit.missingTitle} bad />
                <AuditRow label="Missing description" value={data.audit.missingDescription} bad />
                <AuditRow label="Title length out of range (30–60)" value={data.audit.titleLength} />
                <AuditRow label="Description length out of range (70–160)" value={data.audit.descriptionLength} />
                <AuditRow label="Missing social image (OG)" value={data.audit.missingOgImage} />
                <AuditRow label="noindex overrides" value={data.audit.noindexOverrides} />
              </div>
              {data.audit.findings.length > 0 && (
                <div className="mt-3 max-h-72 overflow-auto rounded-xl border border-slate-800 bg-slate-900/40 text-xs">
                  <table className="w-full">
                    <thead className="bg-slate-900 sticky top-0 text-slate-400 uppercase text-[10px]">
                      <tr><th className="text-left px-3 py-2">Entity</th><th className="text-left px-3 py-2">Title</th><th className="text-left px-3 py-2">Issues</th></tr>
                    </thead>
                    <tbody>
                      {data.audit.findings.map((f, i) => {
                        const href = TYPE_HREF[f.entity]?.(f.id);
                        return (
                          <tr key={i} className="border-t border-slate-800/60">
                            <td className="px-3 py-1.5 text-slate-400">{f.entity}</td>
                            <td className="px-3 py-1.5 text-slate-200">{href ? <Link href={href} className="hover:text-cyan-300">{f.title || f.slug}</Link> : (f.title || f.slug)}</td>
                            <td className="px-3 py-1.5 text-amber-300">{f.issues.join(", ")}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white mb-3">Recent activity</h2>
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-slate-900 text-xs uppercase text-slate-400">
                    <tr><th className="text-left px-4 py-2">Type</th><th className="text-left px-4 py-2">Title</th><th className="text-left px-4 py-2">When</th></tr>
                  </thead>
                  <tbody>
                    {data.recentActivity.map((a, i) => {
                      const href = TYPE_HREF[a.type]?.(a.id);
                      return (
                        <tr key={`${a.type}-${a.id}-${i}`} className="border-t border-slate-800 hover:bg-slate-800/40">
                          <td className="px-4 py-2 text-slate-400 capitalize">{a.type}</td>
                          <td className="px-4 py-2 text-slate-200 truncate max-w-xs">{href ? <Link href={href} className="text-cyan-300 hover:underline">{a.title || "—"}</Link> : (a.title || "—")}</td>
                          <td className="px-4 py-2 text-slate-500 text-xs">{new Date(a.at).toLocaleString()}</td>
                        </tr>
                      );
                    })}
                    {data.recentActivity.length === 0 && (
                      <tr><td colSpan={3} className="px-4 py-8 text-center text-slate-500">No activity yet.</td></tr>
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
