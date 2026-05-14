import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Rocket, Shield, Users, Award, Globe2, Headphones, CheckCircle2 } from "lucide-react";
import { SEO } from "@/components/SEO";
import { SERVICE_GROUPS, INDUSTRIES, TRENDING_SOLUTIONS, HIRE_DEVELOPERS } from "@/data/canonical";
import { BLOG_POSTS } from "@/data/blogIndex";
import { PORTFOLIO } from "@/data/canonical";
import { COMPANY } from "@/data/companyInfo";
import { SERVICE_DESCRIPTIONS } from "@/data/serviceDescriptions";
import { PORTFOLIO_MEDIA } from "@/data/portfolioMedia";
import { ContactQuoteForm } from "@/components/sections/ContactQuoteForm";

// Editable headline metrics shown in the hero stats band. Update these
// numbers here when company milestones change. `countriesServed` is sourced
// from `companyInfo.ts` so it stays in sync with the rest of the site.
const STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: `${COMPANY.countriesServed}+`, label: "Countries Served" },
  { value: "200+", label: "Expert Engineers" },
  { value: "10+", label: "Years of Experience" },
];

const WHY_CHOOSE = [
  { icon: Rocket, title: "Speed to Market", desc: "Agile sprints and a delivery-first culture get your product live in weeks, not quarters." },
  { icon: Shield, title: "Enterprise-Grade Security", desc: "Secure-by-design architecture, code reviews and compliance baked into every release." },
  { icon: Users, title: "Dedicated Senior Team", desc: "Senior engineers, designers and PMs assigned to you — no hand-offs to junior devs." },
  { icon: Award, title: "Award-Winning Quality", desc: "10+ years of shipping award-winning products for startups and enterprises alike." },
  { icon: Globe2, title: "Global Delivery", desc: `Teams operating from ${COMPANY.regions.join(", ")} delivering across ${COMPANY.countriesServed}+ countries.` },
  { icon: Headphones, title: "24/7 Support", desc: "Always-on monitoring and round-the-clock support after launch — at no extra cost." },
];

const PROCESS = [
  { step: "01", title: "Discover", desc: "Free consultation, requirements workshop and a clear scope document." },
  { step: "02", title: "Design", desc: "Wireframes, UX flows and pixel-perfect UI prototypes for sign-off." },
  { step: "03", title: "Develop", desc: "Agile sprints with weekly demos, transparent timelines and code reviews." },
  { step: "04", title: "Deploy & Support", desc: "QA, launch, and 24/7 ongoing monitoring, maintenance and growth support." },
];

const TECH = [
  "React", "Next.js", "Node.js", "Python", "Django", "Laravel", "Flutter", "React Native",
  "Swift", "Kotlin", "AWS", "GCP", "Azure", "PostgreSQL", "MongoDB", "Redis",
  "TensorFlow", "OpenAI", "Solidity", "WordPress", "Shopify", "Magento",
];

const FEATURED_SERVICES = [
  "ai-development",
  "mobile-application-development",
  "web-development-services",
  "blockchain-development", // not in list -> falls back gracefully
  "custom-software-development",
  "ecommerce-development-services",
  "saas-application-development",
  "digital-marketing-services",
];

export default function Home() {
  const featured = FEATURED_SERVICES.map((slug) =>
    SERVICE_GROUPS.flatMap((g) => g.items).find((it) => it.slug === slug),
  ).filter(Boolean) as { slug: string; name: string }[];

  return (
    <>
      <SEO
        title="Waplia Digital Solutions — Mobile, AI, Web, Cloud & Blockchain Engineering"
        description={`${COMPANY.legalName} builds mobile apps, AI products, custom software, eCommerce platforms and cloud solutions for ambitious teams in ${COMPANY.countriesServed}+ countries.`}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 pt-32 pb-24 text-white md:pt-40 md:pb-32">
        <div className="absolute inset-0 -z-0 opacity-40">
          <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="absolute top-20 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-orange-500/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300"
          >
            {COMPANY.regions.join(" · ")} — {COMPANY.countriesServed}+ countries
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-6 bg-gradient-to-br from-white via-white to-cyan-200 bg-clip-text text-5xl font-bold leading-tight text-transparent md:text-7xl"
          >
            {COMPANY.tagline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-7 max-w-3xl text-lg text-slate-300 md:text-xl"
          >
            {COMPANY.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Link
              href="/contact"
              className="rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:shadow-xl"
            >
              Start a project
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="border-y border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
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
              <div className="bg-gradient-to-br from-fuchsia-600 to-cyan-500 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader kicker="What we do" title="End-to-end digital engineering" link={{ href: "/services", label: "All services" }} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featured.map((s, i) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <Link
                  href={`/services/${s.slug}`}
                  className="group block h-full rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-slate-800 dark:from-slate-900 dark:to-slate-950"
                >
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-cyan-600 dark:text-white">
                    {s.name}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">
                    {SERVICE_DESCRIPTIONS[s.slug] || ""}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-600">
                    Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES STRIP */}
      <section className="bg-slate-50 py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Industries" title="Domain expertise that compounds" link={{ href: "/industries", label: "All industries" }} />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {INDUSTRIES.slice(0, 12).map((it) => (
              <Link
                key={it.slug}
                href={`/industries/${it.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-4 text-center text-sm font-medium text-slate-700 transition hover:border-fuchsia-400 hover:text-fuchsia-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
              >
                {it.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING SOLUTIONS */}
      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            kicker="Trending Solutions"
            title={`${TRENDING_SOLUTIONS.length}+ proven app blueprints`}
            link={{ href: "/trending-solutions", label: "Browse all" }}
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {TRENDING_SOLUTIONS.slice(0, 15).map((it) => (
              <Link
                key={it.slug}
                href={`/trending-solutions/${it.slug}`}
                className="rounded-lg bg-gradient-to-br from-orange-50 to-fuchsia-50 px-4 py-3 text-sm font-medium text-slate-800 transition hover:from-orange-100 hover:to-fuchsia-100 dark:from-slate-900 dark:to-slate-900 dark:text-slate-200"
              >
                {it.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="bg-slate-50 py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Portfolio" title="Selected work" link={{ href: "/portfolio", label: "Full portfolio" }} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO.slice(0, 6).map((p) => {
              const fileSlug = "em_portfolios__" + p.importedSlug.replace("em_portfolios/", "");
              const data = PORTFOLIO_MEDIA[fileSlug];
              return (
                <Link
                  key={p.slug}
                  href={`/portfolio/${p.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950"
                >
                  {data?.hero ? (
                    <img
                      src={data.hero}
                      alt={p.name}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-fuchsia-500/10 to-cyan-500/10 text-2xl font-bold text-slate-400">
                      {p.name}
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-base font-semibold group-hover:text-fuchsia-600">{p.name}</h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HIRE STRIP */}
      <section className="bg-gradient-to-br from-cyan-600 via-indigo-700 to-fuchsia-700 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1fr_2fr]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-cyan-200">Hire Developers</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Hire developers across our full stack of services</h2>
            <Link
              href="/hire-developers"
              className="mt-6 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              See engagement models
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {HIRE_DEVELOPERS.slice(0, 9).map((it) => (
              <Link
                key={it.slug}
                href={`/hire/${it.slug}`}
                className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium backdrop-blur transition hover:bg-white/20"
              >
                {it.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Why Waplia" title="Built for ambitious teams" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((w, i) => {
              const Icon = w.icon;
              return (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 transition hover:-translate-y-1 hover:border-fuchsia-400 hover:shadow-xl dark:border-slate-800 dark:from-slate-900 dark:to-slate-950"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-white shadow-lg shadow-fuchsia-500/30">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{w.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-slate-50 py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Our Process" title="From idea to launch in 4 steps" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="bg-gradient-to-br from-fuchsia-500 to-cyan-500 bg-clip-text text-5xl font-bold text-transparent">
                  {p.step}
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">Technology</span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
            We work with the modern stack
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            Production experience across the languages, frameworks and clouds powering today's best products.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {TECH.map((t) => (
              <span
                key={t}
                className="rounded-full border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 dark:text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* INLINE QUOTE FORM */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-20 text-white">
        <div className="absolute inset-0 -z-0 opacity-30">
          <div className="absolute -top-32 left-0 h-96 w-96 rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Free Consultation</span>
            <h2 className="mt-3 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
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
          </div>
          <ContactQuoteForm variant="panel" />
        </div>
      </section>

      {/* FINAL CTA BAND */}
      <section className="bg-gradient-to-r from-fuchsia-600 via-pink-600 to-cyan-600 py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Ready to start your next project?</h2>
            <p className="mt-2 text-white/90">
              Free consultation · transparent pricing · senior dedicated team across {COMPANY.regions.join(", ")}.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Get a free quote
            </Link>
            <a
              href={`tel:${COMPANY.phones[0].replace(/\s/g, "")}`}
              className="rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Call {COMPANY.phones[0]}
            </a>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader kicker="Insights" title="From the Waplia blog" link={{ href: "/blog", label: "All articles" }} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                {post.hero && (
                  <img
                    src={post.hero}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="p-6">
                  <h3 className="line-clamp-2 text-base font-semibold group-hover:text-cyan-600">{post.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                </div>
              </Link>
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
      </div>
      {link && (
        <Link href={link.href} className="text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-500">
          {link.label} →
        </Link>
      )}
    </div>
  );
}
