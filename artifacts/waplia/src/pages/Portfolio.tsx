import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { SEO } from "@/components/SEO";
import { PORTFOLIO } from "@/data/canonical";
import { PORTFOLIO_MEDIA } from "@/data/portfolioMedia";
import { COMPANY } from "@/data/companyInfo";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";
import { FloatingShape } from "@/components/visuals/FloatingShape";

export default function Portfolio() {
  return (
    <>
      <SEO
        title="Portfolio"
        description={`Portfolio of ${COMPANY.legalName}, sourced from waplia.com.`}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-fuchsia-950 to-indigo-900 py-14 text-white sm:py-20 md:py-24">
        <MeshGradient />
        <AuroraBackground variant="section" />
        <FloatingShape variant="grid" className="left-1/2 top-10 h-96 w-96 -translate-x-1/2 text-fuchsia-300/15" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-fuchsia-300 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 bg-gradient-to-br from-white via-fuchsia-100 to-cyan-200 bg-clip-text text-3xl font-bold text-transparent sm:mt-6 sm:text-4xl md:text-6xl"
          >
            {COMPANY.tagline}
          </motion.h1>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 block h-1 w-24 origin-left rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400"
          />
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            {PORTFOLIO.length} projects sourced from waplia.com.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {PORTFOLIO.map((p, i) => {
            const fileSlug = "em_portfolios__" + p.importedSlug.replace("em_portfolios/", "");
            const data = PORTFOLIO_MEDIA[fileSlug];
            return (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.04 }}
              >
                <Link
                  href={`/portfolio/${p.slug}`}
                  className="group relative block overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition hover:-translate-y-1 hover:border-fuchsia-300 hover:shadow-2xl hover:shadow-fuchsia-500/15 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-fuchsia-400/40 gradient-border"
                >
                  {data?.hero ? (
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-800">
                      <img
                        src={data.hero}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                      <span aria-hidden className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-fuchsia-600 opacity-0 shadow-md backdrop-blur transition group-hover:opacity-100 dark:bg-slate-950/90 dark:text-fuchsia-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500" />
                        Case study
                      </span>
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 text-3xl font-bold text-slate-400">
                      {p.name}
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-slate-900 transition group-hover:text-fuchsia-600 dark:text-white">
                      {p.name}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 transition group-hover:gap-2 dark:text-cyan-300">
                      View project <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
