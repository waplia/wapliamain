import { motion } from "framer-motion";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { COMPANY } from "@/data/companyInfo";
import { useImportedPage } from "@/lib/importedContent";
import { ContactQuoteForm } from "@/components/sections/ContactQuoteForm";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";

export default function About() {
  const { page } = useImportedPage("static", "about-us");
  const introParagraphs = page?.intro ?? [];
  const sections = page?.sections ?? [];

  return (
    <>
      <SEO
        title="About Us"
        description={
          page?.description ||
          `${COMPANY.legalName} is an international technology company helping businesses innovate and scale across ${COMPANY.countriesServed}+ countries.`
        }
        image={page?.hero}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-14 text-white sm:py-20 md:py-24">
        <MeshGradient />
        <AuroraBackground variant="section" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
              About Us
            </span>
            <h1 className="mt-5 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-3xl font-bold text-transparent sm:mt-6 sm:text-4xl md:text-6xl">
              {page?.h1 || COMPANY.tagline}
            </h1>
            <p className="mt-6 text-lg text-slate-300">{page?.description || COMPANY.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Stat label="Countries served" value={`${COMPANY.countriesServed}+`} />
              <Stat label="Operating regions" value={`${COMPANY.regions.length}`} />
              <Stat label="Headquarters" value={COMPANY.address.city} />
            </div>
          </div>
          {page?.hero && (
            <div className="overflow-hidden rounded-3xl border border-white/10">
              <img src={page.hero} alt="Waplia" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
            </div>
          )}
        </div>
      </section>

      {introParagraphs.length > 0 && (
        <section className="bg-white py-16 dark:bg-slate-950">
          <div className="mx-auto max-w-4xl space-y-6 px-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {introParagraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </section>
      )}

      {sections.length > 0 && (
        <section className="bg-slate-50 py-12 dark:bg-slate-900 sm:py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
            {sections
              .filter((s) => /story|mission|vision|why|value/i.test(s.heading) || s.paragraphs.length > 0)
              .slice(0, 6)
              .map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-950"
                >
                  <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">{s.heading}</h2>
                  <div className="space-y-3 text-slate-700 dark:text-slate-300">
                    {s.paragraphs.slice(0, 3).map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </div>
                </motion.div>
              ))}
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-gradient-to-br from-fuchsia-600 via-violet-600 to-cyan-600 py-14 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-backdrop opacity-50" />
        <div aria-hidden className="pointer-events-none absolute -top-20 left-1/3 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse-soft" /> Global delivery
          </span>
          <h2 className="text-2xl font-bold md:text-3xl">Operating in {COMPANY.regions.join(" · ")}</h2>
          <p className="max-w-2xl text-white/90">
            Trusted by clients in {COMPANY.countriesServed}+ countries to design, build, and scale digital products.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-12 text-white sm:py-16 md:py-20">
        <AuroraBackground variant="section" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Work with us</span>
            <h2 className="mt-3 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
              Tell us about your project
            </h2>
            <p className="mt-4 text-white/85">
              Free consultation, transparent pricing and a dedicated senior team — we'll respond within one business day.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              See full contact options →
            </Link>
          </div>
          <ContactQuoteForm variant="panel" />
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur">
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-xs uppercase tracking-wider text-cyan-200">{label}</div>
    </div>
  );
}
