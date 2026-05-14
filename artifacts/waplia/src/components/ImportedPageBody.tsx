import { motion } from "framer-motion";
import type { ImportedPage } from "@/lib/importedContent";
import { Link } from "wouter";
import { COMPANY } from "@/data/companyInfo";

interface Props {
  page: ImportedPage;
  kicker?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

/** Generic premium body renderer for any imported waplia.com page. */
export function ImportedPageBody({ page, kicker, ctaHref = "/contact", ctaLabel = "Talk to our experts" }: Props) {
  const heading = page.h1 || page.title;
  return (
    <article className="w-full">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="absolute top-40 right-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[1.2fr_1fr] md:py-32">
          <div>
            {kicker && (
              <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
                {kicker}
              </span>
            )}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-white via-white to-cyan-200 bg-clip-text text-4xl font-bold leading-tight text-transparent md:text-6xl"
            >
              {heading}
            </motion.h1>
            {page.description && (
              <p className="mt-6 max-w-2xl text-lg text-slate-300 md:text-xl">{page.description}</p>
            )}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="rounded-full bg-cyan-400 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-300"
              >
                {ctaLabel}
              </Link>
              <a
                href={`tel:${COMPANY.phones[0].replace(/\s/g, "")}`}
                className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {COMPANY.phones[0]}
              </a>
            </div>
          </div>
          {page.hero && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur"
            >
              <img
                src={page.hero}
                alt={heading}
                loading="eager"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          )}
        </div>
      </section>

      {/* INTRO */}
      {page.intro?.length > 0 && (
        <section className="bg-white py-16 dark:bg-slate-950">
          <div className="mx-auto max-w-4xl space-y-6 px-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {page.intro.map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* SECTIONS */}
      {page.sections?.length > 0 && (
        <section className="bg-slate-50 py-20 dark:bg-slate-900">
          <div className="mx-auto max-w-6xl space-y-16 px-6">
            {page.sections.map((sec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950 md:p-10"
              >
                <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">{sec.heading}</h2>
                <div className="space-y-4 text-slate-700 dark:text-slate-300">
                  {sec.paragraphs.map((p, j) => (
                    <p key={j} className="whitespace-pre-line leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
                {sec.items.length > 0 && (
                  <ul className="mt-6 grid gap-3 md:grid-cols-2">
                    {sec.items.map((it, k) => (
                      <li
                        key={k}
                        className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-400" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      {page.faqs?.length > 0 && (
        <section className="bg-white py-20 dark:bg-slate-950">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="mb-10 text-3xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {page.faqs.map((f, i) => (
                <details
                  key={i}
                  className="group rounded-xl border border-slate-200 bg-slate-50 p-6 open:bg-white dark:border-slate-800 dark:bg-slate-900 dark:open:bg-slate-950"
                >
                  <summary className="cursor-pointer text-lg font-semibold text-slate-900 dark:text-white">
                    {f.question}
                  </summary>
                  <p className="mt-3 text-slate-700 dark:text-slate-300">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-gradient-to-br from-indigo-600 via-fuchsia-600 to-orange-500 py-20 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Ready to build {heading}?</h2>
          <p className="max-w-2xl text-lg text-white/90">
            Talk to our team in {COMPANY.address.city} — we serve clients across {COMPANY.regions.join(", ")} and{" "}
            {COMPANY.countriesServed}+ countries.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href={ctaHref}
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              {ctaLabel}
            </Link>
            <a
              href={`mailto:${COMPANY.email}`}
              className="rounded-full border border-white/40 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {COMPANY.email}
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
