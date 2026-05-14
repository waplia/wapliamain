import { Link } from "wouter";
import { useState, useMemo } from "react";
import { SEO } from "@/components/SEO";
import { TRENDING_SOLUTIONS } from "@/data/canonical";
import { COMPANY } from "@/data/companyInfo";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";

export default function TrendingSolutions() {
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () => TRENDING_SOLUTIONS.filter((s) => s.name.toLowerCase().includes(q.toLowerCase())),
    [q],
  );
  return (
    <>
      <SEO
        title="Trending Solutions"
        description={`Trending app and software solutions offered by ${COMPANY.legalName}. ${COMPANY.description}`}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-fuchsia-600 to-indigo-700 py-14 text-white sm:py-20 md:py-24">
        <AuroraBackground variant="section" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-white">
            Trending Solutions
          </span>
          <h1 className="mt-5 text-3xl font-bold sm:mt-6 sm:text-4xl md:text-6xl">{COMPANY.tagline}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/90">
            {TRENDING_SOLUTIONS.length} trending solutions, each linking to a page sourced from waplia.com.
          </p>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search solutions…"
            className="mx-auto mt-8 block w-full max-w-xl rounded-full border border-white/30 bg-white/10 px-6 py-3 text-white placeholder:text-white/70 backdrop-blur focus:border-white focus:outline-none"
          />
        </div>
      </section>

      <section className="bg-slate-50 py-12 dark:bg-slate-950 sm:py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-3 px-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((it) => (
            <Link
              key={it.slug}
              href={`/trending-solutions/${it.slug}`}
              className="group rounded-xl border border-slate-200 bg-white px-4 py-4 text-center transition hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="text-sm font-medium text-slate-700 group-hover:text-orange-600 dark:text-slate-200">
                {it.name}
              </span>
            </Link>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-slate-500">No solutions match your search.</p>
          )}
        </div>
      </section>
    </>
  );
}
