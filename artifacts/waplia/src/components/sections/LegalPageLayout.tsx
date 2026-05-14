import { ReactNode } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { COMPANY } from "@/data/companyInfo";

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
      <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6">
          <Link href="/" className="text-xs uppercase tracking-[0.2em] text-cyan-300">
            ← Back to Home
          </Link>
          <h1 className="mt-4 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">{intro}</p>
          <p className="mt-3 text-xs text-slate-400">Last updated: {lastUpdated}</p>
        </div>
      </section>
      <section className="bg-white py-16 dark:bg-slate-950">
        <article className="prose prose-slate mx-auto max-w-3xl px-6 dark:prose-invert">
          {sections.map((s) => (
            <section key={s.heading} className="mb-10">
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
            </section>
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
