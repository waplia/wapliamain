import { Link } from "wouter";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { INDUSTRIES } from "@/data/canonical";
import { COMPANY } from "@/data/companyInfo";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";

const INDUSTRY_GRADIENTS = [
  "from-cyan-500 to-blue-500",
  "from-fuchsia-500 to-violet-500",
  "from-emerald-500 to-cyan-500",
  "from-amber-500 to-rose-500",
  "from-pink-500 to-violet-500",
  "from-orange-500 to-fuchsia-500",
];

export default function Industries() {
  return (
    <>
      <SEO
        title="Industries"
        description={`Industries served by ${COMPANY.legalName}: ${INDUSTRIES.map((i) => i.name).slice(0, 8).join(", ")} and more.`}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-fuchsia-950 to-indigo-950 py-14 text-white sm:py-20 md:py-24">
        <AuroraBackground variant="section" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-fuchsia-300">
            Industries
          </span>
          <h1 className="mt-5 bg-gradient-to-br from-white to-fuchsia-200 bg-clip-text text-3xl font-bold text-transparent sm:mt-6 sm:text-4xl md:text-6xl">
            {COMPANY.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">{COMPANY.description}</p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-fuchsia-200">
            {INDUSTRIES.length} industries — each links to a page sourced from waplia.com.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {INDUSTRIES.map((it, i) => (
            <motion.div
              key={it.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
            >
              <Link
                href={`/industries/${it.slug}`}
                className="group relative block h-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-fuchsia-500/10 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 gradient-border"
              >
                <span className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${INDUSTRY_GRADIENTS[i % INDUSTRY_GRADIENTS.length]} opacity-10 blur-2xl transition group-hover:opacity-25`} />
                <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${INDUSTRY_GRADIENTS[i % INDUSTRY_GRADIENTS.length]} text-sm font-bold text-white shadow-lg shadow-fuchsia-500/20 transition group-hover:scale-110 group-hover:rotate-[-3deg]`}>
                  {it.name.charAt(0)}
                </div>
                <h3 className="relative text-xl font-semibold text-slate-900 group-hover:text-fuchsia-600 dark:text-white">
                  {it.name}
                </h3>
                <p className="relative mt-3 text-sm text-slate-500">Explore →</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
