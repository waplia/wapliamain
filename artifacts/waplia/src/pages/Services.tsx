import { Link } from "wouter";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { SERVICE_GROUPS, ALL_SERVICES } from "@/data/canonical";
import { COMPANY } from "@/data/companyInfo";

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description={`Services by ${COMPANY.legalName}. ${COMPANY.description}`}
      />
      <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 py-24 text-white">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
            Services
          </span>
          <h1 className="mt-6 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
            {COMPANY.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">{COMPANY.description}</p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-cyan-300">
            {ALL_SERVICES.length} services across {SERVICE_GROUPS.length} groups — sourced from waplia.com.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl space-y-16 px-6">
          {SERVICE_GROUPS.map((group, gi) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: gi * 0.05 }}
            >
              <div className="mb-6 flex items-end justify-between">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">{group.group}</h2>
                <span className="text-sm text-slate-500">{group.items.length} services</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-cyan-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-500"
                  >
                    <span className="font-medium text-slate-800 group-hover:text-cyan-600 dark:text-slate-100">
                      {item.name}
                    </span>
                    <span className="text-xl text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-500">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
