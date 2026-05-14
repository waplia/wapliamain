import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAdminAuth } from "./AdminAuth";

interface NavItem { href: string; label: string }
interface NavGroup { group: string; items: NavItem[] }

const NAV: NavGroup[] = [
  {
    group: "Overview",
    items: [
      { href: "/admin", label: "Dashboard" },
      { href: "/admin/leads", label: "Leads" },
    ],
  },
  {
    group: "Content",
    items: [
      { href: "/admin/blogs", label: "Blog posts" },
      { href: "/admin/blog-taxonomy", label: "Blog categories & tags" },
      { href: "/admin/pages", label: "Static pages" },
      { href: "/admin/cms/service", label: "Services" },
      { href: "/admin/cms/industry", label: "Industries" },
      { href: "/admin/cms/trending", label: "Trending solutions" },
      { href: "/admin/cms/hire", label: "Hire developers" },
    ],
  },
  {
    group: "Site chrome",
    items: [
      { href: "/admin/menus", label: "Navigation menus" },
      { href: "/admin/contact", label: "Contact info" },
      { href: "/admin/footer", label: "Footer" },
      { href: "/admin/testimonials", label: "Testimonials" },
      { href: "/admin/faqs", label: "FAQs" },
      { href: "/admin/media", label: "Media" },
    ],
  },
  {
    group: "SEO & integrations",
    items: [
      { href: "/admin/seo", label: "SEO overrides" },
      { href: "/admin/crm", label: "CRM webhook" },
      { href: "/admin/settings", label: "Site settings" },
    ],
  },
  {
    group: "System",
    items: [
      { href: "/admin/users", label: "Admin users" },
    ],
  },
];

export function AdminLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAdminAuth();
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      <aside className="w-64 shrink-0 border-r border-slate-800 bg-slate-900/60 p-4 flex flex-col">
        <div className="px-2 py-3">
          <Link href="/admin" className="text-lg font-bold text-white">Waplia Admin</Link>
        </div>
        <nav className="mt-2 flex-1 overflow-y-auto">
          {NAV.map((grp) => (
            <div key={grp.group} className="mb-3">
              <div className="px-3 mb-1 text-[10px] uppercase tracking-widest text-slate-500 font-semibold">{grp.group}</div>
              {grp.items.map((item) => {
                const active = location === item.href || (item.href !== "/admin" && location.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-3 py-1.5 rounded-lg text-sm mb-0.5 transition ${
                      active ? "bg-cyan-500/20 text-cyan-200" : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="border-t border-slate-800 pt-3 mt-3">
          <div className="px-2 mb-2 text-xs">
            <div className="text-slate-200 font-medium truncate">{user?.name || user?.email}</div>
            <div className="text-slate-500 truncate">{user?.role}</div>
          </div>
          <a href="/" target="_blank" rel="noreferrer" className="block px-3 py-1.5 text-xs text-slate-400 hover:text-white">↗ View site</a>
          <button
            onClick={() => logout()}
            className="w-full text-left px-3 py-1.5 text-xs text-slate-400 hover:text-white"
          >
            Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-x-hidden">{children}</main>
    </div>
  );
}

export function PageHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      {action}
    </div>
  );
}

export const inputCls =
  "w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white focus:border-cyan-500 focus:outline-none text-sm";
export const labelCls = "block text-xs uppercase tracking-wider text-slate-400 mb-1";
export const btnPrimary =
  "inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-white font-semibold text-sm hover:opacity-90 disabled:opacity-60";
export const btnGhost =
  "inline-flex items-center justify-center px-4 py-2 rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 text-sm";
export const btnDanger =
  "inline-flex items-center justify-center px-3 py-1.5 rounded-lg border border-red-500/40 text-red-300 hover:bg-red-500/10 text-xs";
