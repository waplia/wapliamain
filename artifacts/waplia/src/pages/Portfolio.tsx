import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Filter } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { caseStudies } from "@/data/caseStudies";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";

const INDUSTRIES = ["All", ...Array.from(new Set(caseStudies.map((c) => c.industry)))];
const STACKS = Array.from(new Set(caseStudies.flatMap((c) => c.techStack))).sort();

export default function Portfolio() {
  const [filter, setFilter] = useState<string>("All");
  const [activeStacks, setActiveStacks] = useState<string[]>([]);

  const toggleStack = (s: string) =>
    setActiveStacks((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const filtered = useMemo(() => {
    return caseStudies.filter((c) => {
      const industryOk = filter === "All" || c.industry === filter;
      const stackOk = activeStacks.length === 0 || activeStacks.every((s) => c.techStack.includes(s));
      return industryOk && stackOk;
    });
  }, [filter, activeStacks]);

  return (
    <Layout>
      <SEO
        title="Portfolio — Selected Client Work"
        description="A selection of recent products Waplia has engineered for clients in healthcare, energy, media, marketplaces, and PropTech."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://waplia.com/portfolio" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Waplia Portfolio",
            url: "https://waplia.com/portfolio",
            hasPart: caseStudies.map((c) => ({
              "@type": "CreativeWork",
              name: c.title,
              url: `https://waplia.com/portfolio/${c.slug}`,
              about: c.industry,
            })),
          },
        ]}
      />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden border-b bg-card">
        <div className="absolute inset-0 opacity-50 dark:opacity-30 bg-gradient-to-br from-primary/20 via-purple-500/10 to-transparent" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[120px]" />
        <div className="container relative z-10 mx-auto px-4 max-w-5xl text-center">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Selected Client Work
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Products that shipped, scaled, and stuck.</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              A curated look at recent engagements across healthcare, energy, media, marketplaces, and PropTech — and the engineering decisions behind each one.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-10 bg-background border-b sticky top-20 z-30 backdrop-blur-md bg-background/80">
        <div className="container mx-auto px-4 max-w-6xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground mr-2">
              <Filter className="w-4 h-4" /> Industry
            </span>
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                onClick={() => setFilter(ind)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  filter === ind
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-card border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-2">Stack</span>
            {STACKS.map((s) => {
              const active = activeStacks.includes(s);
              return (
                <button
                  key={s}
                  onClick={() => toggleStack(s)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    active
                      ? "bg-foreground text-background"
                      : "bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              );
            })}
            {activeStacks.length > 0 && (
              <button
                onClick={() => setActiveStacks([])}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-primary hover:underline"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          {filtered.length === 0 ? (
            <div className="text-center py-20 border rounded-[3rem] bg-card border-dashed">
              <h3 className="text-2xl font-bold mb-2">No projects in this category yet</h3>
              <p className="text-muted-foreground">Try another filter — more case studies are added each quarter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {filtered.map((c, i) => (
                <RevealOnScroll key={c.slug} delay={i * 0.05}>
                  <Link
                    href={`/portfolio/${c.slug}`}
                    className="group block h-full border rounded-[2.5rem] overflow-hidden bg-card hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <div className={`absolute inset-0 bg-gradient-to-br ${c.accent} mix-blend-multiply z-10`} />
                      <img
                        src={c.coverImageUrl}
                        alt={c.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 z-20 flex gap-2">
                        <span className="bg-background/90 backdrop-blur-sm px-3 py-1.5 text-xs font-bold rounded-lg border">
                          {c.industry}
                        </span>
                        <span className="bg-background/90 backdrop-blur-sm px-3 py-1.5 text-xs font-bold rounded-lg border">
                          {c.year}
                        </span>
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="text-xs font-bold uppercase tracking-wider text-primary mb-3">{c.service}</div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-snug group-hover:text-primary transition-colors">
                        {c.title}
                      </h3>
                      <p className="text-muted-foreground text-base mb-6 leading-relaxed line-clamp-3">{c.summary}</p>
                      <div className="grid grid-cols-2 gap-4 pt-6 border-t">
                        {c.metrics.slice(0, 2).map((m) => (
                          <div key={m.label}>
                            <div className="text-2xl font-bold text-primary">{m.value}</div>
                            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mt-1">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-sm font-bold text-primary mt-6 group-hover:gap-3 transition-all">
                        Read case study <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-32 bg-card border-t">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Have a product that deserves this kind of build?</h2>
            <p className="text-xl text-muted-foreground mb-10">
              We take on a small number of new client engagements each quarter. Tell us what you're building and we'll come back within two business days.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 h-14 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:gap-3 transition-all shadow-lg shadow-primary/20"
            >
              Start a conversation <ArrowRight className="w-5 h-5" />
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </Layout>
  );
}
