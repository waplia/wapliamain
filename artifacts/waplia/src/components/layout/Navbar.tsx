import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICE_GROUPS, INDUSTRIES, TRENDING_SOLUTIONS, HIRE_DEVELOPERS } from "@/data/canonical";
import { COMPANY } from "@/data/companyInfo";
import { cn } from "@/lib/utils";

const NAV_ITEMS: Array<{ label: string; href: string; mega?: "services" | "industries" | "trending" | "hire" }> = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: "services" },
  { label: "Industries", href: "/industries", mega: "industries" },
  { label: "Trending", href: "/trending-solutions", mega: "trending" },
  { label: "Hire", href: "/hire-developers", mega: "hire" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [, navigate] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(null);
  const go = (href: string) => {
    navigate(href);
    close();
    setMobileOpen(false);
    setMobileSection(null);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm dark:bg-slate-950/90"
          : "bg-white/80 dark:bg-slate-950/60 backdrop-blur",
      )}
      onMouseLeave={close}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:h-20 lg:px-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-400 text-base font-bold text-white shadow-lg shadow-fuchsia-500/30">
            <span className="absolute inset-0 -z-10 animate-pulse bg-gradient-to-tr from-cyan-400/40 to-fuchsia-500/40 blur-md" />
            W
          </div>
          <div className="leading-tight">
            <div className="text-base font-bold text-slate-900 dark:text-white">{COMPANY.shortName}</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500">Digital Solutions</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => item.mega && setOpen(item.mega)}
              onMouseLeave={() => !item.mega && close()}
            >
              <Link
                href={item.href}
                className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-400"
                onClick={close}
              >
                {item.label}
                {item.mega && <ChevronDown className="h-3.5 w-3.5" />}
              </Link>
            </div>
          ))}
          <Link
            href="/contact"
            className="ml-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:shadow-xl hover:shadow-fuchsia-500/40"
          >
            <Sparkles className="h-4 w-4" />
            Get Quote
          </Link>
        </nav>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-700 dark:text-slate-200"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full hidden border-t border-slate-200 bg-white shadow-2xl lg:block dark:border-slate-800 dark:bg-slate-950 max-h-[80vh] overflow-y-auto"
          >
            {open === "services" && (
              <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3 lg:grid-cols-4">
                {SERVICE_GROUPS.map((g) => (
                  <div key={g.group}>
                    <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-cyan-600">{g.group}</h4>
                    <ul className="space-y-1.5">
                      {g.items.map((it) => (
                        <li key={it.slug}>
                          <button
                            onClick={() => go(`/services/${it.slug}`)}
                            className="text-left text-sm text-slate-700 hover:text-cyan-600 dark:text-slate-300"
                          >
                            {it.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {open === "industries" && (
              <div className="mx-auto grid max-w-7xl gap-3 px-6 py-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {INDUSTRIES.map((it) => (
                  <button
                    key={it.slug}
                    onClick={() => go(`/industries/${it.slug}`)}
                    className="rounded-lg border border-slate-200 px-4 py-3 text-left text-sm text-slate-700 transition hover:border-fuchsia-400 hover:text-fuchsia-600 dark:border-slate-800 dark:text-slate-200"
                  >
                    {it.name}
                  </button>
                ))}
              </div>
            )}
            {open === "trending" && (
              <div className="mx-auto grid max-w-7xl gap-2 px-6 py-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {TRENDING_SOLUTIONS.map((it) => (
                  <button
                    key={it.slug}
                    onClick={() => go(`/trending-solutions/${it.slug}`)}
                    className="rounded-md px-3 py-1.5 text-left text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 dark:text-slate-300 dark:hover:bg-slate-900"
                  >
                    {it.name}
                  </button>
                ))}
              </div>
            )}
            {open === "hire" && (
              <div className="mx-auto grid max-w-7xl gap-3 px-6 py-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {HIRE_DEVELOPERS.map((it) => (
                  <button
                    key={it.slug}
                    onClick={() => go(`/hire/${it.slug}`)}
                    className="rounded-lg border border-slate-200 px-4 py-3 text-left text-sm text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-200"
                  >
                    {it.name}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 max-h-[85vh] overflow-y-auto"
          >
            <div className="px-4 py-2">
              {NAV_ITEMS.map((it) => (
                <div key={it.href} className="border-b border-slate-100 dark:border-slate-900">
                  {it.mega ? (
                    <>
                      <button
                        onClick={() => setMobileSection((s) => (s === it.mega ? null : it.mega!))}
                        className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-slate-800 dark:text-slate-100"
                      >
                        <span>{it.label}</span>
                        <ChevronRight
                          className={cn("h-4 w-4 transition", mobileSection === it.mega && "rotate-90")}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileSection === it.mega && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-3 pl-3">
                              <button
                                onClick={() => go(it.href)}
                                className="block w-full py-2 text-left text-sm font-semibold text-cyan-600"
                              >
                                View all →
                              </button>
                              {it.mega === "services" &&
                                SERVICE_GROUPS.map((g) => (
                                  <div key={g.group} className="mt-2">
                                    <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                      {g.group}
                                    </div>
                                    {g.items.map((s) => (
                                      <button
                                        key={s.slug}
                                        onClick={() => go(`/services/${s.slug}`)}
                                        className="block w-full py-1.5 text-left text-sm text-slate-700 dark:text-slate-300"
                                      >
                                        {s.name}
                                      </button>
                                    ))}
                                  </div>
                                ))}
                              {it.mega === "industries" &&
                                INDUSTRIES.map((s) => (
                                  <button
                                    key={s.slug}
                                    onClick={() => go(`/industries/${s.slug}`)}
                                    className="block w-full py-1.5 text-left text-sm text-slate-700 dark:text-slate-300"
                                  >
                                    {s.name}
                                  </button>
                                ))}
                              {it.mega === "trending" &&
                                TRENDING_SOLUTIONS.map((s) => (
                                  <button
                                    key={s.slug}
                                    onClick={() => go(`/trending-solutions/${s.slug}`)}
                                    className="block w-full py-1.5 text-left text-sm text-slate-700 dark:text-slate-300"
                                  >
                                    {s.name}
                                  </button>
                                ))}
                              {it.mega === "hire" &&
                                HIRE_DEVELOPERS.map((s) => (
                                  <button
                                    key={s.slug}
                                    onClick={() => go(`/hire/${s.slug}`)}
                                    className="block w-full py-1.5 text-left text-sm text-slate-700 dark:text-slate-300"
                                  >
                                    {s.name}
                                  </button>
                                ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <button
                      onClick={() => go(it.href)}
                      className="block w-full py-3 text-left text-base font-semibold text-slate-800 dark:text-slate-100"
                    >
                      {it.label}
                    </button>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 mb-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg"
              >
                <Sparkles className="h-4 w-4" />
                Get Free Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
