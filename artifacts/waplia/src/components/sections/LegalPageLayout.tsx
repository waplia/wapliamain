import { ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { COMPANY } from "@/data/companyInfo";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";
import { FloatingShape } from "@/components/visuals/FloatingShape";

interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface Props {
  title: string;
  description: string;
  intro: string;
  sections: LegalSection[];
  lastUpdated?: string;
}

export function LegalPageLayout({
  title,
  description,
  intro,
  sections,
  lastUpdated = "May 2026",
}: Props) {
  return (
    <>
      <SEO title={title} description={description} />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 py-14 text-white sm:py-20 md:py-24">
        <MeshGradient />
        <AuroraBackground variant="section" />
        <FloatingShape className="-left-20 top-10 h-72 w-72 opacity-25" gradient="from-fuchsia-500/40 to-transparent" />
        <FloatingShape className="-right-16 bottom-0 h-80 w-80 opacity-20" gradient="from-cyan-500/40 to-transparent" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300 transition hover:border-cyan-300/60 hover:bg-white/10"
          >
            ← Back to Home
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mt-4 bg-gradient-to-br from-white via-fuchsia-100 to-cyan-200 bg-clip-text text-3xl font-bold text-transparent sm:mt-5 sm:text-4xl md:text-5xl"
          >
            {title}
          </motion.h1>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ transformOrigin: "left" }}
            className="mt-4 block h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">{intro}</p>
          <p className="mt-3 text-xs text-slate-400">Last updated: {lastUpdated}</p>
        </div>
      </section>
      <section className="bg-white py-16 dark:bg-slate-950">
        <article className="prose prose-slate mx-auto max-w-3xl px-6 dark:prose-invert">
          {sections.map((s, idx) => (
            <motion.section
              key={s.heading}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.3) }}
              className="mb-10"
            >
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{s.heading}</h2>
              {s.paragraphs?.map((p, i) => (
                <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="ml-5 list-disc space-y-1 text-slate-700 dark:text-slate-300">
                  {s.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </motion.section>
          ))}
          <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Questions?</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              For any questions about this policy, please contact {COMPANY.legalName} at{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-cyan-600 underline">
                {COMPANY.email}
              </a>
              .
            </p>
          </section>
        </article>
      </section>
    </>
  );
}

interface ChildProps {
  children?: ReactNode;
}
export function LegalChildren({ children }: ChildProps) {
  return <>{children}</>;
}
