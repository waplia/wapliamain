import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Rocket,
  Shield,
  Users,
  Award,
  Globe2,
  Headphones,
  CheckCircle2,
  Brain,
  Smartphone,
  Code2,
  Boxes,
  Layers,
  ShoppingBag,
  Cloud,
  Megaphone,
  Compass,
  Pencil,
  Wrench,
  ShieldCheck,
  Palette,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { SERVICE_GROUPS, INDUSTRIES, TRENDING_SOLUTIONS, HIRE_DEVELOPERS } from "@/data/canonical";
import { BLOG_POSTS } from "@/data/blogIndex";
import { PORTFOLIO } from "@/data/canonical";
import { COMPANY } from "@/data/companyInfo";
import { SERVICE_DESCRIPTIONS } from "@/data/serviceDescriptions";
import { PORTFOLIO_MEDIA } from "@/data/portfolioMedia";
import { ContactQuoteForm } from "@/components/sections/ContactQuoteForm";
import { TechStackTabs } from "@/components/sections/TechStackTabs";
import { LocationCards } from "@/components/sections/LocationCards";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";
import { ParticleField } from "@/components/visuals/ParticleField";
import { GradientIconTile } from "@/components/visuals/GradientIconTile";
import { GlowButton } from "@/components/visuals/GlowButton";
import { FloatingShape } from "@/components/visuals/FloatingShape";
import { HeroMockup } from "@/components/visuals/HeroMockup";
import { SectionDivider } from "@/components/visuals/SectionDivider";
import { LogoMarquee } from "@/components/visuals/LogoMarquee";
import { GlobalPresenceMap, type PresencePoint } from "@/components/visuals/GlobalPresenceMap";

// Approximate longitude/latitude → % positions on a flat 800×360 world map.
// Tuned visually to match the decorative continent silhouette in GlobalPresenceMap.
const PRESENCE_POINTS: PresencePoint[] = [
  { x: 70, y: 50, label: "Jaipur (HQ)", type: "HQ" },
  { x: 79, y: 52, label: "Hong Kong", type: "Branch" },
  { x: 60, y: 51, label: "Dubai", type: "Branch" },
  { x: 48, y: 38, label: "London", type: "Branch" },
  { x: 22, y: 44, label: "Wyoming", type: "Branch" },
];

const TECH_MARQUEE = [
  "React", "Next.js", "Vue", "Angular", "Node.js", "Python", "Django", "FastAPI",
  "Swift", "Kotlin", "Flutter", "React Native", "AWS", "GCP", "Azure", "PostgreSQL",
  "MongoDB", "Redis", "Kafka", "Kubernetes", "Terraform", "PyTorch", "TensorFlow",
  "Solidity", "Stripe", "Tailwind", "GraphQL", "Snowflake", "Databricks",
];

const STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: `${COMPANY.countriesServed}+`, label: "Countries Served" },
  { value: "200+", label: "Expert Engineers" },
  { value: "10+", label: "Years of Experience" },
];

const WHY_CHOOSE = [
  { icon: Rocket, title: "Speed to Market", desc: "Agile sprints and a delivery-first culture get your product live in weeks, not quarters.", grad: "from-fuchsia-500 to-orange-400" },
  { icon: Shield, title: "Enterprise-Grade Security", desc: "Secure-by-design architecture, code reviews and compliance baked into every release.", grad: "from-emerald-500 to-cyan-500" },
  { icon: Users, title: "Dedicated Senior Team", desc: "Senior engineers, designers and PMs assigned to you — no hand-offs to junior devs.", grad: "from-violet-500 to-fuchsia-500" },
  { icon: Award, title: "Award-Winning Quality", desc: "10+ years of shipping award-winning products for startups and enterprises alike.", grad: "from-amber-500 to-rose-500" },
  { icon: Globe2, title: "Global Delivery", desc: `Teams operating from ${COMPANY.regions.join(", ")} delivering across ${COMPANY.countriesServed}+ countries.`, grad: "from-cyan-500 to-blue-500" },
  { icon: Headphones, title: "24/7 Support", desc: "Always-on monitoring and round-the-clock support after launch — at no extra cost.", grad: "from-pink-500 to-violet-500" },
];

const PROCESS = [
  { step: "01", title: "Discover", desc: "Free consultation, requirements workshop and a clear scope document.", icon: Compass, grad: "from-cyan-500 to-blue-500" },
  { step: "02", title: "Design", desc: "Wireframes, UX flows and pixel-perfect UI prototypes for sign-off.", icon: Pencil, grad: "from-fuchsia-500 to-violet-500" },
  { step: "03", title: "Develop", desc: "Agile sprints with weekly demos, transparent timelines and code reviews.", icon: Wrench, grad: "from-amber-500 to-fuchsia-500" },
  { step: "04", title: "Deploy & Support", desc: "QA, launch, and 24/7 ongoing monitoring, maintenance and growth support.", icon: ShieldCheck, grad: "from-emerald-500 to-cyan-500" },
];

const FEATURED_SERVICES = [
  "ai-development",
  "mobile-application-development",
  "web-development-services",
  "blockchain-development",
  "custom-software-development",
  "ecommerce-development-services",
  "saas-application-development",
  "digital-marketing-services",
  "graphic-design-services",
];

// Inline name/description fallbacks for slugs that aren't in canonical SERVICE_GROUPS yet.
const FEATURED_OVERRIDES: Record<string, { name: string; description: string }> = {
  "graphic-design-services": {
    name: "Graphic Design Services",
    description:
      "Brand identity, marketing creatives, UI illustrations and print collateral crafted to make your product look unmistakably premium.",
  },
};

const SERVICE_VISUALS: Record<string, { icon: typeof Brain; grad: string }> = {
  "ai-development": { icon: Brain, grad: "from-violet-500 to-fuchsia-500" },
  "mobile-application-development": { icon: Smartphone, grad: "from-cyan-500 to-blue-500" },
  "web-development-services": { icon: Code2, grad: "from-fuchsia-500 to-orange-400" },
  "blockchain-development": { icon: Boxes, grad: "from-amber-500 to-rose-500" },
  "custom-software-development": { icon: Layers, grad: "from-emerald-500 to-cyan-500" },
  "ecommerce-development-services": { icon: ShoppingBag, grad: "from-pink-500 to-violet-500" },
  "saas-application-development": { icon: Cloud, grad: "from-cyan-400 to-fuchsia-500" },
  "digital-marketing-services": { icon: Megaphone, grad: "from-orange-500 to-fuchsia-500" },
  "graphic-design-services": { icon: Palette, grad: "from-rose-500 to-amber-400" },
};

const INDUSTRY_GRADIENTS = [
  "from-cyan-500 to-blue-500",
  "from-fuchsia-500 to-violet-500",
  "from-emerald-500 to-cyan-500",
  "from-amber-500 to-rose-500",
  "from-pink-500 to-violet-500",
  "from-orange-500 to-fuchsia-500",
];

export default function Home() {
  const reduce = useReducedMotion();
  const T = <B extends { duration: number; delay?: number }>(base: B) =>
    reduce ? { duration: 0 } : base;
  const featured = FEATURED_SERVICES.map((slug) => {
    const canonical = SERVICE_GROUPS.flatMap((g) => g.items).find((it) => it.slug === slug);
    if (canonical) return { slug: canonical.slug, name: canonical.name };
    const override = FEATURED_OVERRIDES[slug];
    if (override) return { slug, name: override.name };
    return null;
  }).filter(Boolean) as { slug: string; name: string }[];

  return (
    <>
      <SEO
        title="Waplia Digital Solutions — Mobile, AI, Web, Cloud & Blockchain Engineering"
        description={`${COMPANY.legalName} builds mobile apps, AI products, custom software, eCommerce platforms and cloud solutions for ambitious teams in ${COMPANY.countriesServed}+ countries.`}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 pt-20 pb-14 text-white sm:pt-28 sm:pb-20 md:pt-36 md:pb-32">
        <MeshGradient intensity="bold" />
        <AuroraBackground variant="hero" />
        <ParticleField className="hidden md:block" density={40} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_1fr]">
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300 backdrop-blur"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {COMPANY.regions.join(" · ")} — {COMPANY.countriesServed}+ countries
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-gradient-brand mt-5 text-3xl font-bold leading-[1.1] sm:mt-6 sm:text-4xl md:text-6xl md:leading-[1.05] lg:text-7xl"
            >
              {COMPANY.tagline}
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              style={{ transformOrigin: "left" }}
              className="mx-auto mt-4 h-1 w-32 rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 lg:mx-0"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mx-auto mt-5 max-w-2xl text-base text-slate-300 sm:mt-7 sm:text-lg lg:mx-0 md:text-xl"
            >
              {COMPANY.description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4 lg:justify-start"
            >
              <GlowButton href="/contact" size="lg">
                Start a project <ArrowRight className="h-4 w-4" />
              </GlowButton>
              <GlowButton href="/services" variant="ghost" size="lg">
                Explore services
              </GlowButton>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {COMPANY.regions.map((r) => (
                <span
                  key={r}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-slate-200 backdrop-blur"
                >
                  <span className="h-1 w-1 rounded-full bg-cyan-300" />
                  {r}
                </span>
              ))}
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:hidden"
          >
            <HeroMockup compact />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden justify-center lg:flex"
          >
            <HeroMockup />
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="wave" fromColor="rgb(255 255 255)" className="-mt-12 text-white dark:hidden" />
      <SectionDivider variant="wave" fromColor="rgb(2 6 23)" className="-mt-12 hidden dark:block" />

      {/* STATS BAND */}
      <section className="relative border-y border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="text-center"
            >
              <div className="bg-gradient-to-br from-fuchsia-600 via-violet-600 to-cyan-500 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="relative overflow-hidden bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
        <FloatingShape variant="dots" className="left-0 top-10 h-64 w-64 text-fuchsia-300/20 dark:text-fuchsia-500/15" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeader kicker="What we do" title="End-to-end digital engineering" link={{ href: "/services", label: "All services" }} />
          <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:mt-10">
            {featured.map((s, i) => {
              const v = SERVICE_VISUALS[s.slug] || { icon: Code2, grad: "from-fuchsia-500 to-cyan-500" };
              return (
                <motion.div
                  key={s.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                >
                  <Link
                    href={`/services/${s.slug}`}
                    className="group relative block h-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:border-transparent hover:shadow-2xl hover:shadow-fuchsia-500/10 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 gradient-border"
                  >
                    <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${v.grad} opacity-10 blur-2xl transition group-hover:opacity-30`} />
                    <GradientIconTile icon={v.icon} gradient={v.grad} />
                    <h3 className="mt-5 text-lg font-semibold text-slate-900 group-hover:text-fuchsia-600 dark:text-white dark:group-hover:text-cyan-300">
                      {s.name}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">
                      {SERVICE_DESCRIPTIONS[s.slug] || FEATURED_OVERRIDES[s.slug]?.description || ""}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-600">
                      Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES STRIP */}
      <section className="relative overflow-hidden bg-slate-50 py-12 dark:bg-slate-900 sm:py-16 md:py-20">
        <FloatingShape variant="grid" className="right-0 top-0 h-72 w-72 text-cyan-400/20" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Industries" title="Domain expertise that compounds" link={{ href: "/industries", label: "All industries" }} />
          <div className="mt-8 grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:mt-10">
            {INDUSTRIES.slice(0, 12).map((it, i) => {
              const grad = INDUSTRY_GRADIENTS[i % INDUSTRY_GRADIENTS.length];
              return (
                <Link
                  key={it.slug}
                  href={`/industries/${it.slug}`}
                  className="shine-on-hover group relative flex items-start gap-2.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2.5 text-left text-sm font-medium text-slate-700 transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-cyan-400/40 sm:items-center sm:gap-3 sm:p-3"
                >
                  <span className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${grad} transition-transform duration-300 group-hover:scale-x-100`} />
                  <span
                    aria-hidden
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${grad} text-xs font-bold text-white shadow-sm transition group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-md`}
                  >
                    {it.name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
                  </span>
                  <span className="relative flex-1 text-[12px] leading-tight transition line-clamp-2 group-hover:text-slate-900 dark:group-hover:text-white sm:line-clamp-1 sm:truncate sm:text-sm">{it.name}</span>
                  <ArrowRight aria-hidden className="hidden h-3.5 w-3.5 flex-shrink-0 -translate-x-1 text-slate-400 opacity-0 transition group-hover:translate-x-0 group-hover:text-cyan-500 group-hover:opacity-100 sm:inline-block" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRENDING SOLUTIONS */}
      <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            kicker="Trending Solutions"
            title={`${TRENDING_SOLUTIONS.length}+ proven app blueprints`}
            link={{ href: "/trending-solutions", label: "Browse all" }}
          />
          <div className="mt-8 grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:mt-10">
            {TRENDING_SOLUTIONS.slice(0, 15).map((it, i) => (
              <motion.div
                key={it.slug}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: (i % 5) * 0.04 }}
              >
                <Link
                  href={`/trending-solutions/${it.slug}`}
                  className="shine-on-hover group relative block overflow-hidden rounded-lg border border-slate-200 bg-gradient-to-br from-orange-50 via-fuchsia-50 to-cyan-50 px-4 py-3 text-sm font-medium text-slate-800 transition hover:-translate-y-1 hover:border-fuchsia-300 hover:shadow-lg hover:shadow-fuchsia-500/10 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 dark:text-slate-200 dark:hover:border-fuchsia-400/40"
                >
                  <span aria-hidden className="absolute -inset-x-4 -top-4 h-12 rotate-12 bg-gradient-to-r from-fuchsia-400/0 via-fuchsia-400/30 to-cyan-400/0 opacity-0 blur-xl transition-opacity group-hover:opacity-100" />
                  <span aria-hidden className="absolute left-0 top-0 h-full w-0.5 origin-bottom scale-y-0 bg-gradient-to-b from-fuchsia-500 to-cyan-500 transition-transform duration-300 group-hover:scale-y-100" />
                  <span className="relative flex items-center justify-between gap-2">
                    <span className="line-clamp-2 text-[12px] leading-tight sm:line-clamp-1 sm:truncate sm:text-sm">{it.name}</span>
                    <ArrowRight aria-hidden className="hidden h-3.5 w-3.5 flex-shrink-0 -translate-x-1 text-fuchsia-500 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="bg-slate-50 py-12 dark:bg-slate-900 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Portfolio" title="Selected work" link={{ href: "/portfolio", label: "Full portfolio" }} />
          <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:mt-10">
            {PORTFOLIO.slice(0, 6).map((p) => {
              const fileSlug = "em_portfolios__" + p.importedSlug.replace("em_portfolios/", "");
              const data = PORTFOLIO_MEDIA[fileSlug];
              return (
                <Link
                  key={p.slug}
                  href={`/portfolio/${p.slug}`}
                  className="group relative block overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-fuchsia-300 hover:shadow-2xl hover:shadow-fuchsia-500/15 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-fuchsia-400/40 gradient-border"
                >
                  <div className="relative overflow-hidden">
                    {data?.hero ? (
                      <img
                        src={data.hero}
                        alt={p.name}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-fuchsia-500/10 to-cyan-500/10 text-2xl font-bold text-slate-400">
                        {p.name}
                      </div>
                    )}
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 transition group-hover:opacity-100" />
                    <span aria-hidden className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-fuchsia-600 opacity-0 shadow-md backdrop-blur transition group-hover:opacity-100 dark:bg-slate-950/90 dark:text-fuchsia-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500" />
                      Case study
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold transition group-hover:text-fuchsia-600 dark:text-white">{p.name}</h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 transition group-hover:gap-2 dark:text-cyan-300">
                      View project <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECH MARQUEE */}
      <LogoMarquee items={TECH_MARQUEE} heading="Stacks our engineers ship every week" />

      {/* HIRE STRIP */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-600 via-indigo-700 to-fuchsia-700 py-12 text-white sm:py-16 md:py-20">
        <AuroraBackground variant="section" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1fr_2fr]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-cyan-200">Hire Developers</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Hire developers across our full stack of services</h2>
            <GlowButton href="/hire-developers" className="mt-6">
              See engagement models <ArrowRight className="h-4 w-4" />
            </GlowButton>
          </div>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
            {HIRE_DEVELOPERS.slice(0, 9).map((it, i) => (
              <motion.div
                key={it.slug}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: (i % 3) * 0.04 }}
              >
                <Link
                  href={`/hire/${it.slug}`}
                  className="shine-on-hover group relative block overflow-hidden rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium backdrop-blur transition hover:-translate-y-1 hover:border-white/60 hover:bg-white/20 hover:shadow-lg hover:shadow-cyan-500/20"
                >
                  <span aria-hidden className="absolute left-0 top-0 h-full w-0.5 origin-bottom scale-y-0 bg-gradient-to-b from-cyan-300 to-fuchsia-300 transition-transform duration-300 group-hover:scale-y-100" />
                  <span className="relative flex items-center justify-between">
                    {it.name}
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative overflow-hidden bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
        <FloatingShape className="-left-20 top-20 h-80 w-80" gradient="from-fuchsia-400/15 to-cyan-400/15" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Why Waplia" title="Built for ambitious teams" />
          <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-3">
            {WHY_CHOOSE.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 gradient-border"
              >
                <div className={`absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${w.grad} opacity-10 blur-2xl transition group-hover:opacity-25`} />
                <GradientIconTile icon={w.icon} gradient={w.grad} />
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS — animated timeline */}
      <section className="relative overflow-hidden bg-slate-50 py-12 dark:bg-slate-900 sm:py-16 md:py-20">
        <FloatingShape variant="grid" className="left-1/2 top-10 h-96 w-96 -translate-x-1/2 text-fuchsia-400/10" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Our Process" title="From idea to launch in 4 steps" />

          {/* Desktop animated timeline — alternating top/bottom */}
          <div className="relative mt-16 hidden md:block">
            <svg
              aria-hidden
              viewBox="0 0 1000 8"
              preserveAspectRatio="none"
              className="absolute left-0 right-0 top-1/2 h-2 w-full -translate-y-1/2"
            >
              <motion.line
                x1="40"
                y1="4"
                x2="960"
                y2="4"
                stroke="url(#process-line)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={T({ duration: 1.4, ease: "easeOut" as const })}
              />
              <defs>
                <linearGradient id="process-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#22d3ee" />
                  <stop offset="0.5" stopColor="#a855f7" />
                  <stop offset="1" stopColor="#e879f9" />
                </linearGradient>
              </defs>
            </svg>
            <div className="grid min-h-[28rem] grid-cols-4 gap-6">
              {PROCESS.map((p, i) => {
                const above = i % 2 === 0;
                const Card = (
                  <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                    <GradientIconTile icon={p.icon} gradient={p.grad} size="sm" />
                    <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{p.desc}</p>
                  </div>
                );
                const Connector = (
                  <span
                    aria-hidden
                    className={`mx-auto block w-px bg-gradient-to-b ${above ? "from-fuchsia-400/60 to-transparent" : "from-transparent to-fuchsia-400/60"} h-6`}
                  />
                );
                return (
                  <motion.div
                    key={p.step}
                    initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={T({ duration: 0.4, delay: 0.2 + i * 0.15 })}
                    className="relative flex flex-col items-center justify-center text-center"
                  >
                    {above && (
                      <>
                        {Card}
                        {Connector}
                      </>
                    )}
                    <div className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${p.grad} text-base font-bold text-white shadow-xl shadow-fuchsia-500/30 ring-4 ring-slate-50 dark:ring-slate-900`}>
                      {p.step}
                    </div>
                    {!above && (
                      <>
                        {Connector}
                        {Card}
                      </>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="relative mt-12 md:hidden">
            <span className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-fuchsia-500 to-orange-400" />
            <div className="space-y-6">
              {PROCESS.map((p) => (
                <div key={p.step} className="relative flex gap-4">
                  <div className={`relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${p.grad} text-base font-bold text-white shadow-xl ring-4 ring-slate-50 dark:ring-slate-900`}>
                    {p.step}
                  </div>
                  <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                    <GradientIconTile icon={p.icon} gradient={p.grad} size="sm" />
                    <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">{p.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK (tabbed) */}
      <TechStackTabs />

      {/* GLOBAL OFFICES */}
      <LocationCards />

      {/* GLOBAL PRESENCE MAP */}
      <GlobalPresenceMap
        points={PRESENCE_POINTS}
        kicker="Global delivery"
        heading={`Teams across ${COMPANY.regions.join(", ")}`}
        caption={`Our global offices coordinate around the clock to deliver projects in ${COMPANY.countriesServed}+ countries — with our headquarters in Jaipur, India and branches in Dubai, Hong Kong, London and Sheridan, Wyoming.`}
      />

      <SectionDivider variant="curve" fromColor="rgb(2 6 23)" flip className="-mb-8 text-slate-950" />

      {/* INLINE QUOTE FORM */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-12 text-white sm:py-16 md:py-20">
        <AuroraBackground variant="section" />
        <ParticleField className="hidden md:block" density={28} />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Free Consultation</span>
            <h2 className="text-gradient-brand mt-3 text-4xl font-bold md:text-5xl">
              Let's build something incredible together
            </h2>
            <p className="mt-5 text-lg text-white/85">
              Tell us about your idea and we'll come back with a tailored proposal — scope, timeline and indicative
              pricing — within one business day.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/90">
              {[
                "Free 30-minute strategy consultation",
                "Transparent pricing and clear milestones",
                "NDA-backed confidentiality on request",
                `Dedicated team across ${COMPANY.regions.join(", ")}`,
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 hidden items-center gap-3 text-sm font-semibold text-cyan-200 lg:flex">
              <span className="uppercase tracking-[0.2em]">Start here</span>
              <motion.span
                aria-hidden
                animate={reduce ? undefined : { x: [0, 8, 0] }}
                transition={reduce ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex h-9 w-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 text-cyan-200 ring-1 ring-cyan-300/40"
              >
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </div>
          </div>
          <ContactQuoteForm variant="panel" />
        </div>
      </section>

      {/* FINAL CTA BAND */}
      <section className="relative overflow-hidden bg-gradient-to-r from-fuchsia-600 via-pink-600 to-cyan-600 py-10 text-white sm:py-14">
        <FloatingShape className="left-10 top-0 h-40 w-40" gradient="from-white/40 to-transparent" />
        <FloatingShape className="right-10 bottom-0 h-48 w-48" gradient="from-cyan-200/40 to-transparent" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Ready to start your next project?</h2>
            <p className="mt-2 text-white/90">
              Free consultation · transparent pricing · senior dedicated team across {COMPANY.regions.join(", ")}.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="shine-on-hover group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-950/30 transition hover:-translate-y-0.5 hover:scale-105 hover:bg-slate-100 hover:shadow-xl"
            >
              Get a free quote
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <a
              href={`tel:${COMPANY.phones[0].replace(/\s/g, "")}`}
              className="group inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/15"
            >
              <span aria-hidden className="flex h-2 w-2 items-center justify-center">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-emerald-300 opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              Call {COMPANY.phones[0]}
            </a>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Insights" title="From the Waplia blog" link={{ href: "/blog", label: "All articles" }} />
          <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-6 lg:mt-10 lg:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-2xl hover:shadow-cyan-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400/40 gradient-border"
                >
                  {post.hero && (
                    <div className="relative overflow-hidden">
                      <img
                        src={post.hero}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                    </div>
                  )}
                  <div className="p-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Insight</span>
                    <h3 className="mt-1 line-clamp-2 text-base font-semibold transition group-hover:text-cyan-600 dark:text-white">{post.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 transition group-hover:gap-2 dark:text-cyan-300">
                      Read article <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

function SectionHeader({
  kicker,
  title,
  link,
}: {
  kicker: string;
  title: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">{kicker}</span>
        <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">{title}</h2>
        <span className="mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400" />
      </div>
      {link && (
        <Link href={link.href} className="text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-500">
          {link.label} →
        </Link>
      )}
    </div>
  );
}
