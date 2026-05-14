import { motion } from "framer-motion";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { COMPANY } from "@/data/companyInfo";
import { useImportedPage } from "@/lib/importedContent";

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
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
              About Us
            </span>
            <h1 className="mt-6 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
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
        <section className="bg-slate-50 py-20 dark:bg-slate-900">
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

      <section className="bg-gradient-to-br from-fuchsia-600 to-cyan-600 py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Operating in {COMPANY.regions.join(" · ")}</h2>
          <p className="max-w-2xl text-lg text-white/90">
            Trusted by clients in {COMPANY.countriesServed}+ countries to design, build, and scale digital products.
          </p>
          <Link
            href="/contact"
            className="mt-4 rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Talk to our team
          </Link>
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
