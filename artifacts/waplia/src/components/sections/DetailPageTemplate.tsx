import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import {
  CheckCircle2,
  Sparkles,
  Rocket,
  Shield,
  Users,
  Award,
  Globe2,
  Headphones,
  ArrowRight,
} from "lucide-react";
import type { ImportedPage } from "@/lib/importedContent";
import { COMPANY } from "@/data/companyInfo";
import { ContactQuoteForm } from "@/components/sections/ContactQuoteForm";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";
import { GradientIconTile } from "@/components/visuals/GradientIconTile";
import { FloatingShape } from "@/components/visuals/FloatingShape";
import { AppModulesGrid } from "@/components/visuals/AppModulesGrid";
import { WorkflowTimeline } from "@/components/visuals/WorkflowTimeline";
import { StatStrip } from "@/components/visuals/StatStrip";
import { IconFeatureGrid } from "@/components/visuals/IconFeatureGrid";
import { MobileFrameMockup } from "@/components/visuals/MobileFrameMockup";
import { DashboardMockup } from "@/components/visuals/DashboardMockup";
import type { PageEnrichment } from "@/data/pageEnrichments";

const BENEFIT_GRADIENTS = [
  "from-fuchsia-500 to-orange-400",
  "from-emerald-500 to-cyan-500",
  "from-violet-500 to-fuchsia-500",
  "from-amber-500 to-rose-500",
  "from-cyan-500 to-blue-500",
  "from-pink-500 to-violet-500",
];

export interface RelatedItem {
  slug: string;
  name: string;
  href: string;
  blurb?: string;
}

interface Props {
  page: ImportedPage;
  kicker: string;
  kickerHref: string;
  ctaLabel?: string;
  /** Items shown in the "Related" cross-link grid at the bottom. */
  related?: RelatedItem[];
  relatedHeading?: string;
  /** Items shown in the "Use cases / industries served" grid above related. */
  useCases?: RelatedItem[];
  useCasesHeading?: string;
  /**
   * Optional scope key (e.g. `service:web-development-services`) used to
   * fetch admin-managed FAQs from the CMS and merge them into the page's
   * FAQ block. Falls through silently if the API is unreachable so the
   * static fallbacks still render.
   */
  faqPlacement?: string;
  /**
   * Optional structured enrichment (modules, workflow, mockup, etc.) that the
   * scraped imported JSON didn't capture. Each block renders only when its
   * source data is present, so omitting `enrichment` falls back to the
   * legacy template behaviour.
   */
  enrichment?: PageEnrichment;
}

const SITE = "https://waplia.com";

const DEFAULT_BENEFITS = [
  { icon: Rocket, title: "Faster time-to-market", desc: "Agile sprints, weekly demos and a delivery-first culture." },
  { icon: Shield, title: "Enterprise-grade security", desc: "Secure-by-design architecture, code reviews, compliance baked in." },
  { icon: Users, title: "Senior dedicated team", desc: "Senior engineers, designers and PMs assigned to you end-to-end." },
  { icon: Award, title: "Award-winning quality", desc: "10+ years shipping award-winning products for startups and enterprises." },
  { icon: Globe2, title: "Global delivery", desc: `Teams across ${COMPANY.regions.join(", ")} serving ${COMPANY.countriesServed}+ countries.` },
  { icon: Headphones, title: "24/7 ongoing support", desc: "Always-on monitoring and round-the-clock support after launch." },
];

const DEFAULT_PROCESS = [
  { step: "01", title: "Discover", desc: "Free consultation, requirements workshop and a clear scope document." },
  { step: "02", title: "Design", desc: "Wireframes, UX flows and pixel-perfect UI prototypes for sign-off." },
  { step: "03", title: "Develop", desc: "Agile sprints with weekly demos, transparent timelines and code reviews." },
  { step: "04", title: "Deploy & Support", desc: "QA, launch and 24/7 ongoing monitoring, maintenance and growth support." },
];

const DEFAULT_TECH = [
  "React", "Next.js", "Node.js", "Python", "Django", "Laravel", "Flutter", "React Native",
  "Swift", "Kotlin", "AWS", "GCP", "Azure", "PostgreSQL", "MongoDB", "Redis",
  "TensorFlow", "OpenAI", "WordPress", "Shopify",
];

/**
 * Generic fallback FAQs used when the imported page has no FAQ entries.
 * Almost all of the scraped waplia.com pages had no structured FAQs, so we
 * synthesise sensible, page-aware answers from the page title + kicker so
 * every detail page (service / industry / trending / hire / portfolio)
 * always renders an FAQ block.
 */
function buildFallbackFaqs(headline: string, kicker: string): ImportedPage["faqs"] {
  const what = headline;
  const lower = headline.toLowerCase();
  return [
    {
      question: `How long does ${what} take?`,
      answer: `Most ${kicker.toLowerCase()} engagements run between 6 and 16 weeks depending on scope, complexity and integrations. After a free 30-minute consultation we'll share a precise timeline with milestones.`,
    },
    {
      question: `How much does ${what} cost?`,
      answer: `Pricing is scoped per project. Typical engagements range from a few thousand dollars for focused work to enterprise builds. We share transparent fixed-price or time-and-materials proposals after the discovery call.`,
    },
    {
      question: `Do you sign an NDA?`,
      answer: `Yes — we are happy to sign a mutual NDA before any project discussion. Just request it via the form or email ${COMPANY.email} and we'll send our standard NDA the same day.`,
    },
    {
      question: `What does the engagement process look like?`,
      answer: `We follow a 4-step process: Discover (requirements + scope), Design (UX + UI), Develop (agile sprints with weekly demos) and Deploy & Support (QA, launch and 24/7 ongoing monitoring).`,
    },
    {
      question: `Will I work with senior engineers?`,
      answer: `Yes. ${COMPANY.shortName} assigns a dedicated team of senior engineers, designers and a product manager to your project — there are no hand-offs to junior developers.`,
    },
    {
      question: `Do you provide post-launch support for ${lower}?`,
      answer: `Absolutely. Every engagement includes ongoing maintenance, monitoring, security patches and feature enhancements through flexible monthly retainers.`,
    },
  ];
}

type ImportedSection = ImportedPage["sections"][number];

interface Bucketed {
  overview: ImportedSection[];
  offerings: ImportedSection[];
  benefits: ImportedSection[];
  process: ImportedSection[];
  technologies: ImportedSection[];
  useCases: ImportedSection[];
  more: ImportedSection[];
}

/**
 * Deterministically classify each imported section into one of the named
 * template buckets by matching the section heading. Anything we can't
 * classify falls into "more" so no source content is lost.
 */
function bucketSections(sections: ImportedSection[]): Bucketed {
  const out: Bucketed = {
    overview: [],
    offerings: [],
    benefits: [],
    process: [],
    technologies: [],
    useCases: [],
    more: [],
  };
  for (const s of sections) {
    const h = (s.heading || "").toLowerCase();
    if (!h) {
      out.more.push(s);
      continue;
    }
    if (/(overview|introduction|about|what is|why .+ matters)/.test(h)) out.overview.push(s);
    else if (/(service|offering|feature|what we (do|offer|provide)|solution we|deliverable|module)/.test(h))
      out.offerings.push(s);
    else if (/(benefit|advantage|why choose|why waplia|value)/.test(h)) out.benefits.push(s);
    else if (/(process|approach|methodolog|how we work|workflow|step)/.test(h)) out.process.push(s);
    else if (/(tech|stack|tool|framework|platform|language)/.test(h)) out.technologies.push(s);
    else if (/(use case|case stud|application|industries served|sectors|who.+for|client)/.test(h))
      out.useCases.push(s);
    else out.more.push(s);
  }
  return out;
}

export function DetailPageTemplate({
  page,
  kicker,
  kickerHref,
  ctaLabel = "Discuss your project",
  related = [],
  relatedHeading = "Related",
  useCases = [],
  useCasesHeading = "Where this fits",
  faqPlacement,
  enrichment,
}: Props) {
  const headline = page.h1 || page.title;
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  const buckets = bucketSections(page.sections);

  // Pull a list of bullet items for the offerings/benefits/tech blocks. We
  // prefer real imported items and fall back to deterministic defaults.
  const offeringItems = (() => {
    const items = buckets.offerings.flatMap((s) => s.items).filter(Boolean);
    if (items.length >= 4) return items.slice(0, 12);
    // Fallback — derive from intro paragraphs / use a generic set.
    return [
      `${headline} strategy and discovery`,
      "Architecture and solution design",
      "End-to-end engineering and integration",
      "Quality assurance and security testing",
      "Launch, deployment and DevOps",
      "Ongoing support and growth optimisation",
    ];
  })();

  const benefitItems = buckets.benefits.flatMap((s) => s.items).filter(Boolean);
  const processItems = (() => {
    const items = buckets.process.flatMap((s) => s.items).filter(Boolean);
    if (items.length >= 3) {
      return items.slice(0, 6).map((t, i) => ({
        step: String(i + 1).padStart(2, "0"),
        title: t.split(/[:\-–]/)[0].trim().slice(0, 40) || `Step ${i + 1}`,
        desc: t,
      }));
    }
    return DEFAULT_PROCESS;
  })();
  const techChips = (() => {
    const items = buckets.technologies.flatMap((s) => s.items).filter(Boolean);
    return items.length >= 4 ? items.slice(0, 30) : DEFAULT_TECH;
  })();

  // FAQs — render unconditionally. Fall back to generic page-aware Q&A
  // when the imported page didn't include any structured FAQ entries.
  // Admin-managed FAQs scoped to this page (via `faqPlacement`) are
  // appended; deduped by question text so manual page-FAQs always win.
  const baseFaqs = page.faqs.length > 0 ? page.faqs : buildFallbackFaqs(headline, kicker);
  const [extraFaqs, setExtraFaqs] = useState<ImportedPage["faqs"]>([]);
  useEffect(() => {
    if (!faqPlacement) { setExtraFaqs([]); return; }
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}api/site-config/faqs?placement=${encodeURIComponent(faqPlacement)}`)
      .then((r) => (r.ok ? r.json() : { faqs: [] }))
      .then((d: { faqs?: Array<{ question: string; answer: string; placement?: string }> }) => {
        if (cancelled) return;
        // Only show FAQs explicitly placed on this page (server returns
        // global ones too because of the OR clause; filter them out so
        // global FAQs don't blow up every detail page).
        const scoped = (d.faqs || []).filter((f) => f.placement === faqPlacement);
        setExtraFaqs(scoped.map((f) => ({ question: f.question, answer: f.answer })));
      })
      .catch(() => { if (!cancelled) setExtraFaqs([]); });
    return () => { cancelled = true; };
  }, [faqPlacement]);
  const seen = new Set(baseFaqs.map((f) => f.question.toLowerCase().trim()));
  const faqs = [...baseFaqs, ...extraFaqs.filter((f) => !seen.has(f.question.toLowerCase().trim()))];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: kicker, item: `${SITE}${kickerHref}` },
      { "@type": "ListItem", position: 3, name: headline, item: `${SITE}${path}` },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-14 text-white sm:py-20 md:py-24">
        <MeshGradient />
        <AuroraBackground variant="section" />
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-backdrop opacity-60" />
        <FloatingShape className="-left-32 top-10 h-80 w-80 opacity-30" gradient="from-fuchsia-500/40 to-transparent" />
        <FloatingShape className="-right-24 bottom-0 h-96 w-96 opacity-25" gradient="from-cyan-500/40 to-transparent" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Link
              href={kickerHref}
              className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300 transition hover:border-cyan-300/60 hover:bg-white/10"
            >
              ← {kicker}
            </Link>
            <h1 className="mt-5 bg-gradient-to-br from-white via-fuchsia-100 to-cyan-200 bg-clip-text text-3xl font-bold leading-tight text-transparent sm:mt-6 sm:text-4xl md:text-5xl">
              {headline}
            </h1>
            <span aria-hidden className="mt-4 block h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400" />
            {page.intro[0] && <p className="mt-6 text-lg leading-relaxed text-slate-300">{page.intro[0]}</p>}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#quote-form"
                className="shine-on-hover group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-500/40"
              >
                <Sparkles className="h-4 w-4 transition group-hover:rotate-12" /> {ctaLabel}
              </a>
              <a
                href={`tel:${COMPANY.phones[0].replace(/\s/g, "")}`}
                className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-cyan-300/60 hover:bg-white/10"
              >
                Call {COMPANY.phones[0]}
              </a>
            </div>
          </div>
          {page.hero && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl shadow-fuchsia-500/20 gradient-border"
            >
              <img
                src={page.hero}
                alt={headline}
                className="h-full w-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-slate-950/40 via-transparent to-transparent" />
            </motion.div>
          )}
        </div>
        {enrichment?.tagline && (
          <p className="relative mx-auto mt-8 max-w-3xl px-6 text-center text-sm uppercase tracking-[0.2em] text-cyan-200/80">
            {enrichment.tagline}
          </p>
        )}
      </section>

      {enrichment?.stats && enrichment.stats.length > 0 && (
        <StatStrip stats={enrichment.stats} />
      )}

      {/* OVERVIEW */}
      <section className="bg-white py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-4xl px-6">
          <SectionKicker label="Overview" />
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">About {headline}</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {(buckets.overview[0]?.paragraphs && buckets.overview[0].paragraphs.length > 0
              ? buckets.overview[0].paragraphs
              : page.intro.length > 1
                ? page.intro.slice(1)
                : [
                    `At ${COMPANY.shortName}, we help ambitious teams plan, design, build and scale ${headline.toLowerCase()} that drive measurable business outcomes — from idea to launch and beyond.`,
                  ]
            ).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* OFFERINGS */}
      <section className="bg-slate-50 py-12 dark:bg-slate-900 sm:py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionKicker label="What we offer" />
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">Our {kicker.toLowerCase()} capabilities</h2>
          <div className="mt-8 grid gap-4 grid-cols-2 lg:mt-10 lg:grid-cols-3">
            {offeringItems.map((it, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-cyan-500" />
                <span className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{it}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES + MOCKUP (enrichment-driven) */}
      {enrichment?.modules && enrichment.modules.length > 0 && (
        enrichment.mockup ? (
          <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start">
              <div>
                <AppModulesGrid
                  modules={enrichment.modules}
                  kicker={enrichment.modulesKicker || "Inside the platform"}
                  heading={enrichment.modulesHeading || `${headline} modules & features`}
                />
              </div>
              <div className="lg:sticky lg:top-24">
                {enrichment.mockup.kind === "mobile" ? (
                  <MobileFrameMockup
                    title={enrichment.mockup.title}
                    subtitle={enrichment.mockup.subtitle}
                    bullets={(enrichment.mockup.bullets || []).map((label) => ({ label }))}
                    accent={enrichment.mockup.accent}
                  />
                ) : (
                  <DashboardMockup
                    title={enrichment.mockup.title}
                    subtitle={enrichment.mockup.subtitle}
                    metrics={enrichment.mockup.metrics}
                    accent={enrichment.mockup.accent}
                  />
                )}
              </div>
            </div>
          </section>
        ) : (
          <AppModulesGrid
            modules={enrichment.modules}
            kicker={enrichment.modulesKicker || "Inside the platform"}
            heading={enrichment.modulesHeading || `${headline} modules & features`}
          />
        )
      )}

      {/* MONETISATION (enrichment-driven, mostly for trending app-style solutions) */}
      {enrichment?.monetisation && enrichment.monetisation.length > 0 && (
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-12 text-white sm:py-16 md:py-20">
          <MeshGradient />
          <AuroraBackground variant="section" />
          <div className="relative mx-auto max-w-6xl px-6">
            <SectionKicker label="Revenue streams" tone="dark" />
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">How {headline.toLowerCase()} make money</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {enrichment.monetisation.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur transition hover:border-cyan-300/40 hover:bg-white/10"
                >
                  <h3 className="text-lg font-bold text-white">{m.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{m.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BENEFITS — use whyMatters when present, otherwise fall back. */}
      {enrichment?.whyMatters && enrichment.whyMatters.length > 0 ? (
        <IconFeatureGrid
          features={enrichment.whyMatters}
          heading={enrichment.whyMattersHeading || `Why ${headline.toLowerCase()} with ${COMPANY.shortName}`}
          kicker="Why Waplia"
        />
      ) : (
        <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <SectionKicker label="Why Waplia" />
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">Benefits of working with us</h2>
            <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-6 lg:mt-10 lg:grid-cols-3">
              {benefitItems.length >= 3
                ? benefitItems.slice(0, 6).map((b, i) => (
                    <BenefitCard key={i} index={i} title={b.split(/[:\-–]/)[0].trim().slice(0, 40) || `Benefit ${i + 1}`} desc={b} icon={DEFAULT_BENEFITS[i % DEFAULT_BENEFITS.length].icon} />
                  ))
                : DEFAULT_BENEFITS.map((b, i) => (
                    <BenefitCard key={i} index={i} title={b.title} desc={b.desc} icon={b.icon} />
                  ))}
            </div>
          </div>
        </section>
      )}

      {/* PROCESS — use workflow timeline when present, otherwise default grid. */}
      {enrichment?.workflow && enrichment.workflow.length > 0 ? (
        <WorkflowTimeline
          steps={enrichment.workflow}
          heading={enrichment.workflowHeading || `How we build ${headline.toLowerCase()}`}
          kicker="Workflow"
        />
      ) : (
      <section className="bg-slate-50 py-12 dark:bg-slate-900 sm:py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionKicker label="Our process" />
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">How we deliver</h2>
          <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-6 lg:mt-10 lg:grid-cols-4">
            {processItems.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="group relative rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/10 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-fuchsia-500/40 gradient-border"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-3 right-4 rounded-full border border-fuchsia-300/40 bg-gradient-to-br from-fuchsia-500/15 to-cyan-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-fuchsia-500 backdrop-blur dark:text-fuchsia-300"
                >
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <div className="bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 bg-clip-text text-5xl font-bold text-transparent transition group-hover:scale-110 origin-left inline-block">
                  {p.step}
                </div>
                <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* TECHNOLOGIES — categorised when techGroups provided, flat chips otherwise. */}
      {enrichment?.techGroups && enrichment.techGroups.length > 0 ? (
        <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionKicker label="Technologies" />
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">Modern stack we work with</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {enrichment.techGroups.map((g, gi) => (
                <motion.div
                  key={gi}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: gi * 0.05 }}
                  className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950"
                >
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">{g.category}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {g.items.map((t, i) => (
                      <span
                        key={`${t}-${i}`}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <SectionKicker label="Technologies" />
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">Modern stack we work with</h2>
            <div className="mt-10 flex flex-wrap justify-center gap-2.5">
              {techChips.map((t, i) => (
                <motion.span
                  key={`${t}-${i}`}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.25, delay: Math.min(i * 0.015, 0.4) }}
                  className="cursor-default rounded-full border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition sm:px-4 sm:py-2 sm:text-sm hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-600 hover:shadow-md hover:shadow-cyan-500/20 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* USE CASES / CROSS-LINKS */}
      {useCases.length > 0 && (
        <section className="bg-slate-50 py-12 dark:bg-slate-900 sm:py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <SectionKicker label="Use cases" />
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{useCasesHeading}</h2>
            <div className="mt-8 grid gap-4 grid-cols-2 lg:mt-10 lg:grid-cols-3">
              {useCases.map((u, i) => (
                <motion.div
                  key={u.slug}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                >
                  <Link
                    href={u.href}
                    className="group block rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-cyan-400/60 gradient-border"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{u.name}</span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-500" />
                    </div>
                    {u.blurb && <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{u.blurb}</p>}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ANY EXTRA IMPORTED CONTENT we couldn't classify (preserves source) */}
      {buckets.more.length > 0 && (
        <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
          <div className="mx-auto max-w-5xl space-y-10 px-6">
            {buckets.more.map((s, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900"
              >
                {s.heading && (
                  <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">{s.heading}</h2>
                )}
                {s.paragraphs.map((p, j) => (
                  <p key={j} className="mb-3 leading-relaxed text-slate-700 dark:text-slate-300">
                    {p}
                  </p>
                ))}
                {s.items.length > 0 && (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {s.items.map((it, k) => (
                      <li key={k} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                        <span className="mt-1.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-500" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQs — unconditional, with synthesised fallbacks when source had none */}
      <section className="bg-slate-50 py-12 dark:bg-slate-900 sm:py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <SectionKicker label="FAQ" />
          <h2 className="mt-2 mb-8 text-3xl font-bold text-slate-900 dark:text-white">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details
                key={i}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition open:border-cyan-300 open:shadow-lg open:shadow-cyan-500/5 hover:border-cyan-300 dark:border-slate-800 dark:bg-slate-950 dark:open:border-cyan-400/40 dark:hover:border-cyan-400/40"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-3 text-base font-semibold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
                  <span>{f.question}</span>
                  <span
                    aria-hidden
                    className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500/15 to-cyan-500/15 text-cyan-600 transition group-open:rotate-45 dark:text-cyan-300"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-slate-700 dark:text-slate-300">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED CROSS-LINKS */}
      {related.length > 0 && (
        <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <SectionKicker label="Related" />
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{relatedHeading}</h2>
            <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-5 lg:mt-10 lg:grid-cols-3">
              {related.map((r, i) => (
                <motion.div
                  key={r.slug}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                >
                  <Link
                    href={r.href}
                    className="shine-on-hover group relative block overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:border-fuchsia-400 hover:shadow-2xl hover:shadow-fuchsia-500/10 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 dark:hover:border-fuchsia-400/60 gradient-border"
                  >
                    <span aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-fuchsia-400/15 to-cyan-400/15 opacity-0 blur-2xl transition group-hover:opacity-100" />
                    <div className="flex items-start justify-between">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{r.name}</h3>
                      <ArrowRight className="h-5 w-5 flex-shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-500" />
                    </div>
                    {r.blurb && <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{r.blurb}</p>}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* QUOTE FORM */}
      <section
        id="quote-form"
        className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-12 text-white scroll-mt-24 sm:py-16 md:py-20"
      >
        <AuroraBackground variant="section" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionKicker label="Get a free quote" tone="dark" />
            <h2 className="mt-2 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
              Talk to {COMPANY.shortName} about {headline}
            </h2>
            <p className="mt-4 text-white/85">
              Share your requirements and we'll come back with a tailored proposal — scope, timeline and indicative
              pricing — within one business day.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/85">
              <li>✓ Free 30-minute consultation</li>
              <li>✓ Transparent pricing &amp; clear milestones</li>
              <li>✓ NDA available on request</li>
              <li>✓ Dedicated team across {COMPANY.regions.join(", ")}</li>
            </ul>
            <div className="mt-6 space-y-1 text-sm">
              <a href={`mailto:${COMPANY.email}`} className="block text-cyan-300 hover:underline">
                {COMPANY.email}
              </a>
              <a href={`tel:${COMPANY.phones[0].replace(/\s/g, "")}`} className="block text-cyan-300 hover:underline">
                {COMPANY.phones[0]}
              </a>
            </div>
          </div>
          <ContactQuoteForm
            variant="panel"
            heading={`Request a free quote — ${ctaLabel}`}
            subheading={`Tell us about your ${kicker.toLowerCase()} requirements`}
            defaultService={kicker}
          />
        </div>
      </section>
    </>
  );
}

function SectionKicker({ label, tone = "light" }: { label: string; tone?: "light" | "dark" }) {
  return (
    <span
      className={`text-xs font-bold uppercase tracking-[0.2em] ${
        tone === "dark" ? "text-cyan-300" : "text-cyan-600"
      }`}
    >
      {label}
    </span>
  );
}

function BenefitCard({
  title,
  desc,
  icon: Icon,
  index = 0,
}: {
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  index?: number;
}) {
  const grad = BENEFIT_GRADIENTS[index % BENEFIT_GRADIENTS.length];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 gradient-border"
    >
      <div className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${grad} opacity-10 blur-2xl transition group-hover:opacity-25`} />
      <GradientIconTile icon={Icon} gradient={grad} size="sm" />
      <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{desc}</p>
    </motion.div>
  );
}
