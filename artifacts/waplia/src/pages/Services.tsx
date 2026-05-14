import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";
import { SERVICE_GROUPS, ALL_SERVICES } from "@/data/canonical";
import { COMPANY } from "@/data/companyInfo";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { SectionDivider } from "@/components/visuals/SectionDivider";

const GROUP_GRADIENTS = [
  "from-fuchsia-500 to-orange-400",
  "from-cyan-500 to-blue-500",
  "from-emerald-500 to-cyan-500",
  "from-violet-500 to-fuchsia-500",
  "from-amber-500 to-rose-500",
  "from-pink-500 to-violet-500",
  "from-orange-500 to-fuchsia-500",
];

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description={`Services by ${COMPANY.legalName}. ${COMPANY.description}`}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 py-14 text-white sm:py-20 md:py-24">
        <AuroraBackground variant="section" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
            Services
          </span>
          <h1 className="mt-5 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-3xl font-bold text-transparent sm:mt-6 sm:text-4xl md:text-6xl">
            {COMPANY.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">{COMPANY.description}</p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-cyan-300">
            {ALL_SERVICES.length} services across {SERVICE_GROUPS.length} groups — sourced from waplia.com.
          </p>
        </div>
      </section>

      <SectionDivider variant="wave" fromColor="rgb(248 250 252)" className="-mt-12 dark:hidden" />
      <SectionDivider variant="wave" fromColor="rgb(2 6 23)" className="-mt-12 hidden dark:block" />

      <section className="bg-slate-50 py-12 dark:bg-slate-950 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-6">
          {SERVICE_GROUPS.map((group, gi) => {
            const grad = GROUP_GRADIENTS[gi % GROUP_GRADIENTS.length];
            return (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: gi * 0.05 }}
              >
                <div className="mb-6 flex items-end justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${grad} text-base font-bold text-white shadow-lg shadow-fuchsia-500/20`}>
                      {group.group.charAt(0)}
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">{group.group}</h2>
                  </div>
                  <span className="text-sm text-slate-500">{group.items.length} services</span>
                </div>
                <div className="grid gap-3 grid-cols-2 sm:gap-4 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-fuchsia-500/10 dark:border-slate-800 dark:bg-slate-900 gradient-border"
                    >
                      <span className={`pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-gradient-to-br ${grad} opacity-10 blur-2xl transition group-hover:opacity-25`} />
                      <div className="relative flex items-center gap-3">
                        <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${grad} text-xs font-bold text-white shadow-md transition group-hover:scale-110 group-hover:rotate-[-3deg]`}>
                          {item.name.charAt(0)}
                        </span>
                        <span className="font-medium text-slate-800 group-hover:text-fuchsia-600 dark:text-slate-100">
                          {item.name}
                        </span>
                      </div>
                      <ArrowRight className="relative h-4 w-4 flex-shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-fuchsia-500" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
