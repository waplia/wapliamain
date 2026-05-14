import { useEffect, useState } from "react";
import { Link } from "wouter";
import { api } from "../api";
import { AdminLayout, PageHeader } from "../AdminLayout";

interface Stats {
  counts: { leads: number; newLeads: number; blogs: number; pages: number; testimonials: number; faqs: number };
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
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <Card label="Leads" value={data.counts.leads} accent="from-cyan-500 to-blue-600" />
            <Card label="New leads" value={data.counts.newLeads} accent="from-emerald-500 to-teal-600" />
            <Card label="Blog posts" value={data.counts.blogs} accent="from-fuchsia-500 to-pink-600" />
            <Card label="Pages" value={data.counts.pages} accent="from-amber-500 to-orange-600" />
            <Card label="Testimonials" value={data.counts.testimonials} accent="from-violet-500 to-purple-600" />
            <Card label="FAQs" value={data.counts.faqs} accent="from-rose-500 to-red-600" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-3">Recent leads</h2>
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-900 text-xs uppercase text-slate-400">
                <tr><th className="text-left px-4 py-2">Name</th><th className="text-left px-4 py-2">Email</th><th className="text-left px-4 py-2">Subject</th><th className="text-left px-4 py-2">Status</th><th className="text-left px-4 py-2">When</th></tr>
              </thead>
              <tbody>
                {data.recentLeads.map((l) => (
                  <tr key={l.id} className="border-t border-slate-800 hover:bg-slate-800/40">
                    <td className="px-4 py-2"><Link href={`/admin/leads/${l.id}`} className="text-cyan-300 hover:underline">{l.name}</Link></td>
                    <td className="px-4 py-2 text-slate-300">{l.email}</td>
                    <td className="px-4 py-2 text-slate-300 truncate max-w-xs">{l.subject || "—"}</td>
                    <td className="px-4 py-2"><span className="px-2 py-0.5 rounded text-xs bg-slate-800 text-slate-300">{l.status}</span></td>
                    <td className="px-4 py-2 text-slate-400">{new Date(l.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
                {data.recentLeads.length === 0 && (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">No leads yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </AdminLayout>
  );
}

function Card({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
      <div className={`inline-block h-1.5 w-10 rounded-full bg-gradient-to-r ${accent} mb-3`} />
      <div className="text-3xl font-bold text-white">{value}</div>
      <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">{label}</div>
    </div>
  );
}
