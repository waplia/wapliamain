import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICE_GROUPS, INDUSTRIES, TRENDING_SOLUTIONS, HIRE_DEVELOPERS } from "@/data/canonical";
import { COMPANY } from "@/data/companyInfo";
import { cn } from "@/lib/utils";
import { useSiteConfig, settingString } from "@/lib/siteConfig";

type MegaKey = "services" | "industries" | "trending" | "hire";

const NAV_ITEMS: Array<{ label: string; href: string; mega?: MegaKey }> = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: "services" },
  { label: "Industries", href: "/industries", mega: "industries" },
  { label: "Trending", href: "/trending-solutions", mega: "trending" },
  { label: "Hire", href: "/hire-developers", mega: "hire" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
];

// Group industries into thematic clusters for a grouped dropdown.
const INDUSTRY_GROUPS: Array<{ group: string; slugs: string[] }> = [
  {
    group: "Education & Public Sector",
    slugs: [
      "education",
      "education-app-development",
      "education-it-solutions",
      "government-it-solutions",
    ],
  },
  {
    group: "Finance, Energy & Construction",
    slugs: [
      "banking-finance-insurance-app-development",
      "construction-software-development",
      "energy-management-software-development",
    ],
  },
  {
    group: "Commerce, Travel & Lifestyle",
    slugs: [
      "food-restaurant-app-development",
      "travel-tours-app-development",
      "entertainment-app-development",
      "event-ticketing-app-development",
      "automotive-app-development",
      "gaming-leisure",
    ],
  },
  {
    group: "Cloud, Security & IT Infrastructure",
    slugs: [
      "cloud-computing-solutions",
      "cloud-web-security",
      "developing-asset-tracking-software",
    ],
  },
];

// Group Trending Solutions into thematic columns for the mega menu.
// Every canonical TRENDING_SOLUTIONS slug must appear in exactly one bucket
// here OR fall through to the auto-generated "Other" bucket below.
const TRENDING_GROUPS: Array<{ group: string; slugs: string[] }> = [
  {
    group: "On-Demand & Lifestyle",
    slugs: [
      "taxi-booking-app-development",
      "on-demand-app-development",
      "home-services-app-development",
      "laundry-app-development",
      "salon-app-development",
      "massage-app-development",
      "dating-app-development",
      "matrimonial-app-development",
      "fitness-app-development",
      "yoga-app-development",
      "lifestyle-app-development",
      "dog-walking-app-development",
      "pest-control-app-development",
      "car-wash-app-development",
      "car-service-app-development-company",
      "car-rental-software-development",
      "e-scooter-app-development",
      "ev-charging-station-finder-app-development",
      "driver-app-development",
      "courier-delivery-app-development-company",
      "packers-movers-app-development",
      "fuel-delivery-app-development",
      "party-planner-app-development",
      "photographer-booking-app-development",
      "piano-trainer-booking-app-development",
      "flower-app-development",
      "astrology-app-development-company",
    ],
  },
  {
    group: "Healthcare & Education",
    slugs: [
      "doctor-appointment-app-development",
      "healthcare-app-development",
      "medicine-delivery-app-development",
      "lawyer-app-development-solutions",
      "legal-software-development-company",
      "kids-learning-app-development",
      "tutor-app-development",
      "school-management-software-development",
      "childcare-management-software-development",
      "baby-tracking-app-development",
    ],
  },
  {
    group: "Commerce, Retail & Finance",
    slugs: [
      "shopping-app-development",
      "fashion-ecommerce-website-development-company",
      "grocery-app-development",
      "food-restaurant-app-development",
      "food-donation-app-development-company",
      "food-truck-website-development",
      "cloud-kitchen-management-software-development",
      "drive-thru-restaurant-pos-system-development",
      "supermarket-billing-software-development",
      "ewallet-app-development",
      "expense-management-app-development",
      "invoice-software-development",
      "trading-software-development-company",
      "loyalty-app-development",
      "online-bookkeeping-app-development",
      "crowdfunding-app-development",
      "auction-app-development",
      "classified-app-development",
      "rental-website-development",
      "service-marketplace-app-development",
      "business-service-marketplace",
      "business-app-development-company",
      "startup-app-development",
      "franchise-management-software-development",
      "warehouse-management-software-development",
      "fleet-management-app-development",
      "gps-tracking-solutions",
      "railway-tracking-app-development",
      "real-estate-property-app-development",
      "job-portal-development",
      "influencer-marketing-app-development",
    ],
  },
  {
    group: "Travel, Media, Sports & Social",
    slugs: [
      "hotel-booking-app-development",
      "travel-tours-development",
      "ott-app-development",
      "music-streaming-app-development",
      "video-streaming-app-development",
      "video-editing-app-development",
      "short-video-app-development",
      "podcast-app-development-company",
      "social-media-app-development",
      "messaging-application-development",
      "news-app-development",
      "developing-a-news-application",
      "webcomic-website-development-company",
      "sports-software-development",
      "sports-event-booking-development",
      "sports-betting-app-development-company",
      "live-cricket-score-app-development",
      "fantasy-app-development",
      "fantasy-basketball-app-development",
      "fantasy-football-app-development",
      "fantasy-golf-app-development-company",
      "fantasy-hockey-app-development",
    ],
  },
];

const HIRE_GROUPS: Array<{ group: string; slugs: string[] }> = [
  {
    group: "Mobile",
    slugs: [
      "hire-mobile-app-developer",
      "hire-iphone-app-developer",
      "hire-android-app-developer",
      "hire-flutter-developer",
      "hire-ionic-developer",
      "hire-hybrid-app-developer",
      "hire-xamarin-developer",
      "hire-app-developers",
    ],
  },
  {
    group: "Web & Backend",
    slugs: ["hire-software-developer", "hire-django-developer", "hire-cakephp-developer", "hire-saas-developers"],
  },
  {
    group: "Emerging Tech",
    slugs: ["hire-ai-developers", "hire-blockchain-developers"],
  },
  {
    group: "Engagement Models",
    slugs: ["hire-developers", "hire-offshore-developers"],
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MegaKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MegaKey | null>(null);
  const [, navigate] = useLocation();

  // Optional CMS override for the header menu. When the admin has saved a
  // header menu in /admin/menus, use it; otherwise fall back to the
  // hard-coded NAV_ITEMS so the public site never breaks if the API is
  // unreachable or the menu is empty. Mega-menu metadata is preserved by
  // matching labels against the static set.
  const cfg = useSiteConfig();
  const headerOverride = (() => {
    const raw = cfg?.menus?.["header"];
    if (!Array.isArray(raw) || raw.length === 0) return null;
    const byLabel = new Map(NAV_ITEMS.map((n) => [n.label.toLowerCase(), n]));
    const out: typeof NAV_ITEMS = [];
    for (const r of raw) {
      if (!r || typeof r !== "object") continue;
      const label = typeof (r as Record<string, unknown>).label === "string" ? (r as Record<string, string>).label : "";
      const href = typeof (r as Record<string, unknown>).href === "string" ? (r as Record<string, string>).href : "";
      if (!label || !href) continue;
      const known = byLabel.get(label.toLowerCase());
      out.push({ label, href, mega: known?.mega });
    }
    return out.length > 0 ? out : null;
  })();
  const navItems = headerOverride ?? NAV_ITEMS;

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

  const groupedIndustrySlugs = new Set(INDUSTRY_GROUPS.flatMap((g) => g.slugs));
  const industryLookup = new Map(INDUSTRIES.map((i) => [i.slug, i]));
  const otherIndustries = INDUSTRIES.filter((i) => !groupedIndustrySlugs.has(i.slug));
  const industryColumns = [
    ...INDUSTRY_GROUPS.map((g) => ({
      group: g.group,
      items: g.slugs.map((s) => industryLookup.get(s)).filter((x): x is NonNullable<typeof x> => Boolean(x)),
    })),
    ...(otherIndustries.length ? [{ group: "Other industries", items: otherIndustries }] : []),
  ];

  const trendingLookup = new Map(TRENDING_SOLUTIONS.map((i) => [i.slug, i]));
  const groupedTrendingSlugs = new Set(TRENDING_GROUPS.flatMap((g) => g.slugs));
  const otherTrending = TRENDING_SOLUTIONS.filter((i) => !groupedTrendingSlugs.has(i.slug));
  const trendingColumns = [
    ...TRENDING_GROUPS.map((g) => ({
      group: g.group,
      items: g.slugs.map((s) => trendingLookup.get(s)).filter((x): x is NonNullable<typeof x> => Boolean(x)),
    })),
    ...(otherTrending.length ? [{ group: "More solutions", items: otherTrending }] : []),
  ];

  const hireLookup = new Map(HIRE_DEVELOPERS.map((i) => [i.slug, i]));
  const groupedHireSlugs = new Set(HIRE_GROUPS.flatMap((g) => g.slugs));
  const otherHire = HIRE_DEVELOPERS.filter((i) => !groupedHireSlugs.has(i.slug));
  const hireColumns = [
    ...HIRE_GROUPS.map((g) => ({
      group: g.group,
      items: g.slugs.map((s) => hireLookup.get(s)).filter((x): x is NonNullable<typeof x> => Boolean(x)),
    })),
    ...(otherHire.length ? [{ group: "Other roles", items: otherHire }] : []),
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all",
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_24px_-12px_rgba(15,23,42,0.18)] dark:bg-slate-950/75 dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]"
          : "bg-white/70 dark:bg-slate-950/55 backdrop-blur-md",
      )}
      onMouseLeave={close}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-px transition-opacity duration-500",
          scrolled ? "opacity-100" : "opacity-0",
        )}
      >
        <span className="block h-full w-full animate-line-shimmer" />
      </span>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 lg:h-20 lg:px-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          {(() => {
            const logoUrl = (() => { const v = cfg?.settings?.["branding.logo"]; return typeof v === "string" && v ? v : ""; })();
            if (logoUrl) {
              return <img src={logoUrl} alt={settingString(cfg, "site.name", COMPANY.legalName)} className="h-10 max-w-[160px] object-contain" />;
            }
            return (
              <>
                <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-400 text-base font-bold text-white shadow-lg shadow-fuchsia-500/30">
                  <span className="absolute inset-0 -z-10 animate-pulse bg-gradient-to-tr from-cyan-400/40 to-fuchsia-500/40 blur-md" />
                  W
                </div>
                <div className="leading-tight">
                  <div className="text-base font-bold text-slate-900 dark:text-white">{settingString(cfg, "site.shortName", COMPANY.shortName)}</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500">Digital Solutions</div>
                </div>
              </>
            );
          })()}
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => item.mega && setOpen(item.mega)}
              onMouseLeave={() => !item.mega && close()}
            >
              <Link
                href={item.href}
                className="group relative flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-slate-700 transition hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-400"
                onClick={close}
              >
                {item.label}
                {item.mega && <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-2.5 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-500 transition-transform duration-300 group-hover:scale-x-100"
                />
              </Link>
            </div>
          ))}
          <Link
            href="/contact"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:shadow-xl hover:shadow-fuchsia-500/40"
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
              <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-4">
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
              </div>
            )}
            {open === "industries" && (
              <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-2 lg:grid-cols-4">
                {industryColumns.map((col) => (
                  <div key={col.group}>
                    <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-fuchsia-600">{col.group}</h4>
                    <ul className="space-y-1.5">
                      {col.items.map((it) => (
                        <li key={it.slug}>
                          <button
                            onClick={() => go(`/industries/${it.slug}`)}
                            className="text-left text-sm text-slate-700 hover:text-fuchsia-600 dark:text-slate-300"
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
            {open === "trending" && (
              <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                  {trendingColumns.map((col) => (
                    <div key={col.group}>
                      <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-orange-600">{col.group}</h4>
                      <ul className="space-y-1.5">
                        {col.items.map((it) => (
                          <li key={it.slug}>
                            <button
                              onClick={() => go(`/trending-solutions/${it.slug}`)}
                              className="text-left text-sm text-slate-700 hover:text-orange-600 dark:text-slate-300"
                            >
                              {it.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-right">
                  <button
                    onClick={() => go("/trending-solutions")}
                    className="text-sm font-semibold text-orange-600 hover:text-orange-700"
                  >
                    View all {TRENDING_SOLUTIONS.length} trending solutions →
                  </button>
                </div>
              </div>
            )}
            {open === "hire" && (
              <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                  {hireColumns.map((col) => (
                    <div key={col.group}>
                      <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-fuchsia-600">{col.group}</h4>
                      <ul className="space-y-1.5">
                        {col.items.map((it) => (
                          <li key={it.slug}>
                            <button
                              onClick={() => go(`/hire/${it.slug}`)}
                              className="text-left text-sm text-slate-700 hover:text-fuchsia-600 dark:text-slate-300"
                            >
                              {it.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-right">
                  <button
                    onClick={() => go("/hire-developers")}
                    className="text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-700"
                  >
                    View all hiring options →
                  </button>
                </div>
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
              {navItems.map((it) => (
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
                                industryColumns.map((col) => (
                                  <div key={col.group} className="mt-2">
                                    <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-fuchsia-600">
                                      {col.group}
                                    </div>
                                    {col.items.map((s) => (
                                      <button
                                        key={s.slug}
                                        onClick={() => go(`/industries/${s.slug}`)}
                                        className="block w-full py-1.5 text-left text-sm text-slate-700 dark:text-slate-300"
                                      >
                                        {s.name}
                                      </button>
                                    ))}
                                  </div>
                                ))}
                              {it.mega === "trending" &&
                                trendingColumns.map((col) => (
                                  <div key={col.group} className="mt-2">
                                    <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-orange-600">
                                      {col.group}
                                    </div>
                                    {col.items.map((s) => (
                                      <button
                                        key={s.slug}
                                        onClick={() => go(`/trending-solutions/${s.slug}`)}
                                        className="block w-full py-1.5 text-left text-sm text-slate-700 dark:text-slate-300"
                                      >
                                        {s.name}
                                      </button>
                                    ))}
                                  </div>
                                ))}
                              {it.mega === "hire" &&
                                hireColumns.map((col) => (
                                  <div key={col.group} className="mt-2">
                                    <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-fuchsia-600">
                                      {col.group}
                                    </div>
                                    {col.items.map((s) => (
                                      <button
                                        key={s.slug}
                                        onClick={() => go(`/hire/${s.slug}`)}
                                        className="block w-full py-1.5 text-left text-sm text-slate-700 dark:text-slate-300"
                                      >
                                        {s.name}
                                      </button>
                                    ))}
                                  </div>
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
