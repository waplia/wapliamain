import { motion } from "framer-motion";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import type { ImportedPage } from "@/lib/importedContent";
import { COMPANY } from "@/data/companyInfo";
import { ContactQuoteForm } from "@/components/sections/ContactQuoteForm";

interface Props {
  page: ImportedPage;
  kicker?: string;
  kickerHref?: string;
  ctaLabel?: string;
}

const SITE = "https://waplia.com";

export function ImportedPageBody({ page, kicker, kickerHref, ctaLabel = "Discuss your project" }: Props) {
  const headline = page.h1 || page.title;
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      ...(kicker
        ? [{ "@type": "ListItem", position: 2, name: kicker, item: `${SITE}${kickerHref ?? path.split("/").slice(0, 2).join("/")}` }]
        : []),
      { "@type": "ListItem", position: kicker ? 3 : 2, name: headline, item: `${SITE}${path}` },
    ],
  };
  const faqLd =
    page.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
        {faqLd && <script type="application/ld+json">{JSON.stringify(faqLd)}</script>}
      </Helmet>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-24 text-white">
        <div className="absolute inset-0 -z-0 opacity-30">
          <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="absolute top-20 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-400/20 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            {kicker && (
              <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
                {kicker}
              </span>
            )}
            <h1 className="mt-6 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-4xl font-bold leading-tight text-transparent md:text-5xl">
              {headline}
            </h1>
            {page.intro.length > 0 && (
              <p className="mt-6 text-lg leading-relaxed text-slate-300">{page.intro[0]}</p>
            )}
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl"
            >
              {ctaLabel}
            </Link>
          </div>
          {page.hero && (
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              <img
                src={page.hero}
                alt={headline}
                className="h-full w-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </div>
      </section>

      {page.intro.length > 1 && (
        <section className="bg-white py-16 dark:bg-slate-950">
          <div className="mx-auto max-w-4xl space-y-5 px-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {page.intro.slice(1).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {page.sections.length > 0 && (
        <section className="bg-slate-50 py-20 dark:bg-slate-900">
          <div className="mx-auto max-w-5xl space-y-12 px-6">
            {page.sections.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-950"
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
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {page.faqs.length > 0 && (
        <section className="bg-white py-20 dark:bg-slate-950">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Frequently asked questions</h2>
            <div className="space-y-3">
              {page.faqs.map((f, i) => (
                <details
                  key={i}
                  className="group rounded-xl border border-slate-200 bg-slate-50 p-5 open:bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <summary className="cursor-pointer text-base font-semibold text-slate-900 dark:text-white">
                    {f.question}
                  </summary>
                  <p className="mt-3 text-slate-700 dark:text-slate-300">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Inline contact / quote form — appears on every service, industry, trending,
          hire and portfolio detail page so visitors can convert without leaving. */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-20 text-white">
        <div className="absolute inset-0 -z-0 opacity-30">
          <div className="absolute -top-32 left-0 h-96 w-96 rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Get a free quote</span>
            <h2 className="mt-3 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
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
            subheading={`Tell us about your ${kicker?.toLowerCase() || "project"} requirements`}
            defaultService={kicker || undefined}
          />
        </div>
      </section>
    </>
  );
}
