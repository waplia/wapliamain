import { Link } from "wouter";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { PORTFOLIO } from "@/data/canonical";
import { PORTFOLIO_MEDIA } from "@/data/portfolioMedia";
import { COMPANY } from "@/data/companyInfo";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";

export default function Portfolio() {
  return (
    <>
      <SEO
        title="Portfolio"
        description={`Portfolio of ${COMPANY.legalName}, sourced from waplia.com.`}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-fuchsia-950 to-indigo-900 py-24 text-white">
        <AuroraBackground variant="section" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-fuchsia-300">
            Portfolio
          </span>
          <h1 className="mt-6 bg-gradient-to-br from-white to-fuchsia-200 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
            {COMPANY.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            {PORTFOLIO.length} projects sourced from waplia.com.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.map((p, i) => {
            const fileSlug = "em_portfolios__" + p.importedSlug.replace("em_portfolios/", "");
            const data = PORTFOLIO_MEDIA[fileSlug];
            return (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <Link
                  href={`/portfolio/${p.slug}`}
                  className="group relative block overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-fuchsia-500/15 dark:border-slate-800 dark:bg-slate-900 gradient-border"
                >
                  {data?.hero ? (
                    <div className="aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-800">
                      <img
                        src={data.hero}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 text-3xl font-bold text-slate-400">
                      {p.name}
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-fuchsia-600 dark:text-white">
                      {p.name}
                    </h3>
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
