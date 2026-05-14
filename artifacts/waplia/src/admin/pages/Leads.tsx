import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import { api } from "../api";
import { AdminLayout, PageHeader, btnGhost, btnPrimary, btnDanger, inputCls, labelCls } from "../AdminLayout";

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  subject: string;
  service: string;
  budget: string;
  message: string;
  source: string;
  pagePath: string;
  status: string;
  notes: string;
  createdAt: string;
  crmSyncedAt?: string | null;
}

const STATUSES = ["new", "contacted", "qualified", "won", "lost", "spam"];

export function LeadsList() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    const { leads } = await api.get<{ leads: Lead[] }>(`/admin/leads?${params}`);
    setLeads(leads);
    setLoading(false);
  }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [status]);

  return (
    <AdminLayout>
      <PageHeader title="Leads" action={
        <a href="/api/admin/leads/_/export.csv" className={btnGhost}>Export CSV</a>
      } />
      <div className="flex gap-3 mb-4">
        <input placeholder="Search name, email, subject…" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && load()} className={`${inputCls} max-w-md`} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputCls} max-w-xs`}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button onClick={load} className={btnGhost}>Refresh</button>
      </div>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 text-xs uppercase text-slate-400">
            <tr>
              <th className="text-left px-4 py-2">Name</th>
              <th className="text-left px-4 py-2">Email</th>
              <th className="text-left px-4 py-2">Subject</th>
              <th className="text-left px-4 py-2">Service</th>
              <th className="text-left px-4 py-2">Status</th>
              <th className="text-left px-4 py-2">CRM</th>
              <th className="text-left px-4 py-2">When</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500">Loading…</td></tr>
            ) : leads.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500">No leads yet.</td></tr>
            ) : leads.map((l) => (
              <tr key={l.id} className="border-t border-slate-800 hover:bg-slate-800/40">
                <td className="px-4 py-2"><Link href={`/khandelwalservicemain/leads/${l.id}`} className="text-cyan-300 hover:underline">{l.name}</Link></td>
                <td className="px-4 py-2 text-slate-300">{l.email}</td>
                <td className="px-4 py-2 text-slate-300 truncate max-w-xs">{l.subject || "—"}</td>
                <td className="px-4 py-2 text-slate-400">{l.service || "—"}</td>
                <td className="px-4 py-2"><span className="px-2 py-0.5 rounded text-xs bg-slate-800 text-slate-300">{l.status}</span></td>
                <td className="px-4 py-2 text-slate-400 text-xs">{l.crmSyncedAt ? "✓" : "—"}</td>
                <td className="px-4 py-2 text-slate-400">{new Date(l.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export function LeadDetail() {
  const [, params] = useRoute<{ id: string }>("/khandelwalservicemain/leads/:id");
  const id = Number(params?.id);
  const [data, setData] = useState<{ lead: Lead; crmLogs: Array<{ id: number; success: boolean; statusCode: number | null; createdAt: string; errorMessage: string | null }> } | null>(null);
  const [status, setStatus] = useState("new");
  const [notes, setNotes] = useState("");
  const [savedAt, setSavedAt] = useState("");

  async function load() {
    const d = await api.get<typeof data>(`/admin/leads/${id}`);
    setData(d);
    if (d) { setStatus(d.lead.status); setNotes(d.lead.notes || ""); }
  }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [id]);

  async function save() {
    await api.patch(`/admin/leads/${id}`, { status, notes });
    setSavedAt(new Date().toLocaleTimeString());
    load();
  }
  async function resync() {
    await api.post(`/admin/leads/${id}/resync`);
    load();
  }
  async function del() {
    if (!confirm("Delete this lead?")) return;
    await api.del(`/admin/leads/${id}`);
    window.location.href = "/khandelwalservicemain/leads";
  }

  if (!data) return <AdminLayout><div className="text-slate-400">Loading…</div></AdminLayout>;
  const l = data.lead;
  return (
    <AdminLayout>
      <PageHeader title={`Lead #${l.id}`} action={
        <Link href="/khandelwalservicemain/leads" className={btnGhost}>← Back</Link>
      } />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Section title="Contact">
            <Field label="Name" value={l.name} />
            <Field label="Email" value={<a className="text-cyan-300 hover:underline" href={`mailto:${l.email}`}>{l.email}</a>} />
            <Field label="Phone" value={l.phone || "—"} />
            <Field label="Company" value={l.company || "—"} />
            <Field label="Website" value={l.website ? <a className="text-cyan-300 hover:underline" href={l.website} target="_blank" rel="noreferrer">{l.website}</a> : "—"} />
          </Section>
          <Section title="Enquiry">
            <Field label="Subject" value={l.subject || "—"} />
            <Field label="Service" value={l.service || "—"} />
            <Field label="Budget" value={l.budget || "—"} />
            <Field label="Page" value={l.pagePath || "—"} />
            <Field label="Source" value={l.source} />
            <div className="mt-3">
              <div className="text-xs uppercase text-slate-400 mb-1">Message</div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 whitespace-pre-wrap">{l.message}</div>
            </div>
          </Section>
          <Section title="CRM sync log">
            {data.crmLogs.length === 0 ? <div className="text-slate-500 text-sm">No CRM sync attempts.</div> : (
              <table className="w-full text-xs">
                <thead><tr className="text-slate-400"><th className="text-left">When</th><th className="text-left">Status</th><th className="text-left">HTTP</th><th className="text-left">Error</th></tr></thead>
                <tbody>{data.crmLogs.map((log) => (
                  <tr key={log.id} className="border-t border-slate-800">
                    <td className="py-1.5">{new Date(log.createdAt).toLocaleString()}</td>
                    <td className={log.success ? "text-emerald-400" : "text-red-400"}>{log.success ? "✓ ok" : "✗ failed"}</td>
                    <td>{log.statusCode || "—"}</td>
                    <td className="text-slate-400">{log.errorMessage || ""}</td>
                  </tr>
                ))}</tbody>
              </table>
            )}
          </Section>
        </div>
        <div className="space-y-4">
          <Section title="Manage">
            <label className={labelCls}>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className={inputCls}>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <label className={`${labelCls} mt-3`}>Internal notes</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={6} className={inputCls} />
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={save} className={btnPrimary}>Save</button>
              <button onClick={resync} className={btnGhost}>Re-sync to CRM</button>
              <button onClick={del} className={btnDanger}>Delete</button>
            </div>
            {savedAt && <div className="text-xs text-emerald-400 mt-2">Saved {savedAt}</div>}
          </Section>
        </div>
      </div>
    </AdminLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5">
      <h2 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">{title}</h2>
      {children}
    </div>
  );
}
function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex gap-3 py-1.5 border-b border-slate-800/60 last:border-0 text-sm">
      <div className="w-24 text-slate-400 shrink-0">{label}</div>
      <div className="text-slate-200 break-words">{value}</div>
    </div>
  );
}
