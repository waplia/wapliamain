import { Link } from "wouter";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { HIRE_DEVELOPERS } from "@/data/canonical";
import { COMPANY } from "@/data/companyInfo";

export default function HireDevelopers() {
  return (
    <>
      <SEO
        title="Hire Developers"
        description={`Hire developers from ${COMPANY.legalName}: ${HIRE_DEVELOPERS.map((h) => h.name).slice(0, 6).join(", ")} and more.`}
      />
      <section className="bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
            Hire Developers
          </span>
          <h1 className="mt-6 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
            {COMPANY.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">{COMPANY.description}</p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-cyan-200">
            {HIRE_DEVELOPERS.length} hire-developer pages — each links to a page sourced from waplia.com.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIRE_DEVELOPERS.map((it, i) => (
            <motion.div
              key={it.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
            >
              <Link
                href={`/hire/${it.slug}`}
                className="group block h-full rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-slate-800 dark:from-slate-900 dark:to-slate-950"
              >
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-cyan-600 dark:text-white">
                  {it.name}
                </h3>
                <p className="mt-3 text-sm text-slate-500">Engagement details →</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
