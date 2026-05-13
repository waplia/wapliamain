import { useMemo, useState } from "react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { services } from "@/data/services";
import { Link } from "wouter";
import { ArrowRight, Check, Search } from "lucide-react";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";

const CATEGORIES = ["All", "Engineering", "AI & Data", "Design & Experience", "Cloud & Security"] as const;

const categoryMap: Record<string, (typeof CATEGORIES)[number]> = {
  "mobile-app-development": "Engineering",
  "full-stack-development": "Engineering",
  "software-product-development": "Engineering",
  "ai-development": "AI & Data",
  "ui-ux-design": "Design & Experience",
  "ecommerce-development": "Engineering",
  "cloud-services": "Cloud & Security",
  "cybersecurity": "Cloud & Security",
};

const matrix: Record<string, { teamSize: string; timeline: string; bestFor: string }> = {
  "mobile-app-development": { teamSize: "4–8", timeline: "10–24 wks", bestFor: "Consumer & enterprise apps" },
  "ai-development": { teamSize: "3–6", timeline: "6–18 wks", bestFor: "RAG, agents, ML in product" },
  "software-product-development": { teamSize: "5–12", timeline: "12–36 wks", bestFor: "Net-new SaaS platforms" },
  "full-stack-development": { teamSize: "3–8", timeline: "6–20 wks", bestFor: "Web apps & internal tools" },
  "ui-ux-design": { teamSize: "2–4", timeline: "4–12 wks", bestFor: "Discovery & redesigns" },
  "ecommerce-development": { teamSize: "4–10", timeline: "8–22 wks", bestFor: "Headless storefronts" },
  "cloud-services": { teamSize: "3–6", timeline: "4–16 wks", bestFor: "Migration & platform" },
  "cybersecurity": { teamSize: "2–5", timeline: "4–14 wks", bestFor: "Audits & hardening" },
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const cat = categoryMap[s.slug] ?? "Engineering";
      const matchCat = activeCategory === "All" || cat === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.subServices.some((sub) => sub.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [activeCategory, query]);

  return (
    <Layout>
      <SEO
        title="Our Services - Software Engineering"
        description="Comprehensive software engineering services including Mobile App Development, AI/ML, Custom Software, Cloud, and Cybersecurity."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Services", item: "https://waplia.com/services" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Services",
            url: "https://waplia.com/services",
            hasPart: services.map((s) => ({
              "@type": "Service",
              name: s.name,
              description: s.description,
              url: `https://waplia.com/services/${s.slug}`,
            })),
          },
        ]}
      />

      <section className="relative min-h-[50vh] flex flex-col items-center justify-center pt-32 pb-24 overflow-hidden border-b bg-card">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 animate-shimmer" />
        <div className="container relative z-10 mx-auto px-4 max-w-4xl text-center">
          <RevealOnScroll>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Engineering Excellence</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              End-to-end digital transformation capabilities. We assemble elite teams of engineers, designers, and strategists to solve your hardest technical challenges.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-16 bg-background border-b">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCategory(c)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                    activeCategory === c
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "bg-card border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search services..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-xl border bg-card focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          {filtered.length === 0 ? (
            <div className="text-center py-20 border rounded-[3rem] bg-card border-dashed">
              <h3 className="text-2xl font-bold mb-2">No services match that filter</h3>
              <p className="text-muted-foreground">Try clearing the search or picking a different category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {filtered.map((service, idx) => (
                <RevealOnScroll key={service.slug} delay={idx * 0.05}>
                  <div className="group h-full border rounded-[2.5rem] p-10 lg:p-12 bg-card hover:bg-accent/40 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all flex flex-col relative overflow-hidden">
                    <div className={`absolute -right-20 -top-20 w-64 h-64 rounded-full ${service.color.replace("text-", "bg-")} opacity-5 blur-3xl transition-transform duration-700 group-hover:scale-150`} />

                    <div className="flex flex-col h-full relative z-10">
                      <div className={`w-20 h-20 rounded-2xl ${service.color} flex items-center justify-center mb-8 transition-transform group-hover:-translate-y-2`}>
                        <service.icon className="w-10 h-10" />
                      </div>

                      <h2 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">{service.name}</h2>
                      <p className="text-muted-foreground text-lg mb-8 leading-relaxed">{service.description}</p>

                      <div className="space-y-4 mb-12 flex-1">
                        {service.featuresList.map((feature, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5 text-primary" />
                            </div>
                            <span className="font-medium text-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-8 border-t mt-auto">
                        <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all text-lg">
                          Explore {service.name} <ArrowRight className="w-5 h-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-card border-y">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Compare engagement at a glance</h2>
              <p className="text-xl text-muted-foreground">Typical team size, timeline, and what each service is best suited for.</p>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={0.1}>
            <div className="overflow-x-auto rounded-[2rem] border bg-background shadow-xl shadow-black/5">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">Service</th>
                    <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">Typical team</th>
                    <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">Timeline</th>
                    <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">Best for</th>
                    <th className="py-5 px-6"></th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((s) => {
                    const m = matrix[s.slug];
                    return (
                      <tr key={s.slug} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                        <td className="py-5 px-6 font-bold text-foreground flex items-center gap-3">
                          <span className={`w-9 h-9 rounded-lg ${s.color} flex items-center justify-center`}>
                            <s.icon className="w-4 h-4" />
                          </span>
                          {s.name}
                        </td>
                        <td className="py-5 px-6 text-muted-foreground font-medium">{m?.teamSize}</td>
                        <td className="py-5 px-6 text-muted-foreground font-medium">{m?.timeline}</td>
                        <td className="py-5 px-6 text-muted-foreground font-medium">{m?.bestFor}</td>
                        <td className="py-5 px-6 text-right">
                          <Link href={`/services/${s.slug}`} className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
                            Details <ArrowRight className="w-4 h-4" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        <div className="container max-w-4xl mx-auto px-4 text-center relative z-10">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white">Not sure which stack is right?</h2>
            <p className="text-xl md:text-2xl text-white/80 mb-12">Our solutions architects can help you define the technical roadmap for your product.</p>
            <Link href="/contact">
              <MagneticButton className="bg-white text-primary hover:bg-white/90 h-16 px-10 text-lg font-bold">
                Schedule a Consultation
              </MagneticButton>
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </Layout>
  );
}
