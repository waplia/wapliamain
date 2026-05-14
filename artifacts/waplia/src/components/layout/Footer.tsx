import { Link } from "wouter";
import { Mail, Phone, MapPin, ArrowRight, Facebook, Instagram, Globe2, Linkedin, Twitter, Youtube, Github, MessageCircle } from "lucide-react";
import { COMPANY, OFFICES } from "@/data/companyInfo";
import { useSiteConfig, settingString, settingPresent } from "@/lib/siteConfig";
import { SOCIAL_FIELDS } from "@/lib/brandingKeys";
import { FloatingShape } from "@/components/visuals/FloatingShape";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  "X / Twitter": Twitter,
  YouTube: Youtube,
  Pinterest: Globe2,
  WhatsApp: MessageCircle,
  GitHub: Github,
};

const CORE_SERVICES = [
  { slug: "web-development-services", name: "Web Development" },
  { slug: "mobile-application-development", name: "Mobile App Development" },
  { slug: "custom-software-development", name: "Custom Software" },
  { slug: "ai-development", name: "AI Development" },
  { slug: "saas-application-development", name: "SaaS Development" },
  { slug: "ecommerce-development-services", name: "eCommerce" },
  { slug: "digital-marketing-services", name: "Digital Marketing" },
  { slug: "crm-development-solution", name: "CRM Development" },
];

const KEY_INDUSTRIES = [
  { slug: "education", name: "Education" },
  { slug: "banking-finance-insurance-app-development", name: "Banking & Finance" },
  { slug: "food-restaurant-app-development", name: "Food & Restaurant" },
  { slug: "travel-tours-app-development", name: "Travel & Tours" },
  { slug: "entertainment-app-development", name: "Entertainment" },
  { slug: "construction-software-development", name: "Construction" },
];

export function Footer() {
  // CMS overrides for the contact info, with the bundled COMPANY data as a
  // safe static fallback so the footer always has values.
  const cfg = useSiteConfig();
  const email = settingString(cfg, "contact.email", COMPANY.email);
  const phones = COMPANY.phones;
  const address = settingString(cfg, "contact.address", COMPANY.address.full);
  const siteName = settingString(cfg, "site.name", COMPANY.legalName);
  const shortName = settingString(cfg, "site.shortName", COMPANY.shortName);
  const logoUrl = settingString(cfg, "branding.logoDark", settingString(cfg, "branding.logo", ""));
  const footerText = settingString(
    cfg,
    "footer.copyright",
    settingString(cfg, "footer.text", `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`),
  );
  const socialLinks = SOCIAL_FIELDS
    .map((f) => {
      const override = settingPresent(cfg, f.key);
      const href = override !== undefined ? override : f.fallback;
      return { label: f.label, href };
    })
    .filter((s) => s.href);
  // Pick up arbitrary social.* keys configured in admin that aren't part
  // of the known list, so editors can add networks beyond the default set.
  const knownSocialKeys = new Set(SOCIAL_FIELDS.map((f) => f.key));
  const extraSocialLinks = Object.entries(cfg?.settings || {})
    .filter(([k, v]) => k.startsWith("social.") && !knownSocialKeys.has(k) && typeof v === "string" && v)
    .map(([k, v]) => ({
      label: k.replace(/^social\./, "").replace(/(^|\s)\S/g, (c) => c.toUpperCase()),
      href: String(v),
    }));
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-[#0a0a1f] text-slate-300">
      {/* Glowing animated top border accent */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-500/40 to-transparent" />
      <span aria-hidden className="absolute inset-x-0 top-0 block h-px animate-line-shimmer" />
      <span aria-hidden className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-fuchsia-500/15 via-violet-500/8 to-transparent blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-backdrop opacity-50" />
      <FloatingShape className="left-0 top-40 h-72 w-72 opacity-30" gradient="from-fuchsia-500/30 to-transparent" />
      <FloatingShape className="right-10 bottom-20 h-80 w-80 opacity-20" gradient="from-cyan-500/30 to-transparent" />
      {/* CTA band */}
      <div className="relative overflow-hidden bg-gradient-to-br from-fuchsia-600 via-violet-600 to-cyan-600 py-8 text-white sm:py-12">
        <div className="absolute inset-0 -z-0 opacity-30">
          <div className="absolute -top-20 -left-20 h-80 w-80 animate-float rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-80 w-80 animate-float rounded-full bg-cyan-300/30 blur-3xl" style={{ animationDelay: "2s" }} />
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Have a project in mind?</h2>
            <p className="mt-1 text-white/85">Tell us about it and get a free consultation within one business day.</p>
          </div>
          <Link
            href="/contact"
            className="shine-on-hover group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-slate-900 shadow-xl transition hover:scale-105 hover:shadow-2xl hover:shadow-fuchsia-500/30"
          >
            Get Free Consultation
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
        <div className="grid gap-8 grid-cols-2 sm:gap-10 lg:grid-cols-4">
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              {logoUrl ? (
                <img src={logoUrl} alt={siteName} className="h-10 max-w-[180px] object-contain" />
              ) : (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-400 text-base font-bold text-white">
                    W
                  </div>
                  <div>
                    <div className="text-base font-bold text-white">{shortName}</div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-500">Digital Solutions</div>
                  </div>
                </>
              )}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              International technology &amp; digital transformation partner — web, mobile, AI, eCommerce and cloud
              solutions across {COMPANY.countriesServed}+ countries.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-400" />
                <span>{address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-400" />
                <div className="flex flex-col">
                  {phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-white">
                      {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 flex-shrink-0 text-cyan-400" />
                <a href={`mailto:${email}`} className="hover:text-white">
                  {email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              {[...socialLinks, ...extraSocialLinks].map((s) => (
                <SocialLink key={s.label} href={s.href} label={s.label} />
              ))}
            </div>
          </div>

          {/* Core services */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Core Services</h4>
            <ul className="space-y-2 text-sm">
              {CORE_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/services" className="inline-flex items-center gap-1 font-semibold text-cyan-400 hover:text-cyan-300">
                  View All Services <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Key industries */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Industries</h4>
            <ul className="space-y-2 text-sm">
              {KEY_INDUSTRIES.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className="hover:text-white">
                    {i.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/industries" className="inline-flex items-center gap-1 font-semibold text-fuchsia-400 hover:text-fuchsia-300">
                  View All Industries <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/portfolio" className="hover:text-white">Portfolio</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link href="/hire-developers" className="hover:text-white">Hire Developers</Link></li>
              <li><Link href="/trending-solutions" className="hover:text-white">Trending Solutions</Link></li>
              <li><Link href="/career" className="hover:text-white">Career</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><a href="/sitemap.xml" className="hover:text-white">Sitemap</a></li>
            </ul>
          </div>
        </div>

        {/* Global offices row */}
        <div className="mt-10 border-t border-slate-800 pt-6 sm:mt-12 sm:pt-8">
          <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Global Offices</h4>
          <div className="-mx-6 overflow-x-auto px-6 pb-2 [scrollbar-width:thin]">
            <ul className="flex gap-3">
              {OFFICES.map((o) => (
                <li
                  key={o.key}
                  className="group flex flex-shrink-0 items-center gap-3 whitespace-nowrap rounded-2xl border border-slate-800/80 bg-slate-900/40 px-4 py-2.5 text-xs transition hover:border-cyan-400/40 hover:bg-slate-900/70"
                >
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 text-cyan-300">
                    <MapPin className="h-3 w-3" />
                  </span>
                  <span className="font-semibold text-white">{o.city}</span>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-cyan-300">
                    {o.type}
                  </span>
                  <span className="text-slate-400">{o.full}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 md:flex-row">
          <p>{footerText}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms &amp; Conditions</Link>
            <Link href="/refund-policy" className="hover:text-white">Refund Policy</Link>
            <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
            <Link href="/cookie-policy" className="hover:text-white">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  const Icon = SOCIAL_ICONS[label] || Globe2;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="shine-on-hover group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 text-slate-300 transition hover:scale-110 hover:border-transparent hover:text-white"
    >
      <span className="absolute inset-0 -z-0 bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 opacity-0 transition group-hover:opacity-100" />
      <span aria-hidden className="absolute inset-0 -z-0 bg-fuchsia-500/40 opacity-0 blur-xl transition group-hover:opacity-100" />
      <Icon className="relative h-4 w-4" />
    </a>
  );
}
