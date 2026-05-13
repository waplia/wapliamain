import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { services, heroVariantForSlug, processVariantForSlug } from "@/data/services";
import { faqs } from "@/data/faqs";
import { Link, useParams } from "wouter";
import { CheckCircle2, Code2, ShieldCheck, Award, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import { asset } from "@/lib/assets";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ENGAGEMENT_MODELS = [
  { name: "Fixed Scope", price: "From $25k", best: "Tightly defined deliverables with clear acceptance criteria.", features: ["Locked scope", "Milestone billing", "Fixed delivery date"] },
  { name: "Dedicated Team", price: "From $18k/mo", best: "Long-running product work that needs senior continuity.", features: ["Senior squad", "Weekly velocity reviews", "Roadmap ownership"], highlight: true },
  { name: "Staff Augmentation", price: "From $9k/mo", best: "Plug elite engineers into your existing team and rituals.", features: ["Per-seat billing", "30-day ramp", "Daily standups"] },
];

const SPOTLIGHTS: Record<string, { client: string; outcome: string; metric: string; quote: string; author: string }> = {
  "mobile-app-development": { client: "Series-C HealthTech", outcome: "Cross-platform care app rolled out to 4 countries in 14 weeks.", metric: "180k MAU", quote: "Waplia shipped what our internal team had been blocked on for a year.", author: "VP Engineering" },
  "ai-development": { client: "Enterprise SaaS Platform", outcome: "RAG copilot deflected 62% of L1 support volume within one quarter.", metric: "−62% tickets", quote: "Their evals discipline is what moved this from demo to production.", author: "Head of AI" },
  "software-product-development": { client: "FinTech Lender", outcome: "Built loan origination platform powering $2.4B/yr in volume.", metric: "$2.4B/yr", quote: "Bank-grade execution without the bank-grade timeline.", author: "CTO" },
  "full-stack-development": { client: "Marketplace Scale-Up", outcome: "Re-architected monolith into modular services with zero downtime.", metric: "p95 −74%", quote: "Our delivery velocity tripled after their rebuild.", author: "Head of Product" },
  "ui-ux-design": { client: "B2B SaaS Suite", outcome: "Design system unified 5 product surfaces and lifted activation 38%.", metric: "+38% activation", quote: "First design partner that actually understood our product.", author: "Chief Design Officer" },
  "ecommerce-development": { client: "Global Apparel Brand", outcome: "Headless replatform raised mobile conversion 41% during peak season.", metric: "+41% conversion", quote: "We hit Black Friday with confidence for the first time.", author: "VP Digital" },
  "cloud-services": { client: "Logistics Platform", outcome: "Multi-region migration trimmed infra spend by 36% with zero outage.", metric: "−36% spend", quote: "Their architects told us what to stop building, not just what to build.", author: "VP Infrastructure" },
  "cybersecurity": { client: "FinServ Group", outcome: "Passed SOC 2 Type II in a single audit cycle after our hardening.", metric: "SOC 2 in 1 cycle", quote: "Audit-grade hardening without slowing down feature delivery.", author: "CISO" },
};

export default function ServiceDetail() {
  const { slug } = useParams();

  const service = services.find((s) => s.slug === slug);

  if (!service) {
    const tokens = (slug ?? "").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    const scored = services
      .map((s) => {
        const haystack = `${s.slug} ${s.name} ${s.tagline} ${s.techStack.join(" ")}`.toLowerCase();
        const score = tokens.reduce((acc, t) => acc + (haystack.includes(t) ? 1 : 0), 0);
        return { s, score };
      })
      .sort((a, b) => b.score - a.score);
    const closest = (scored[0]?.score ?? 0) > 0 ? scored[0].s : services[0];
    const otherSuggestions = services.filter((s) => s.slug !== closest.slug).slice(0, 4);

    return (
      <Layout>
        <SEO
          title="Service not found"
          description="The service you were looking for could not be located. We've suggested the closest match from our current capabilities."
        />
        <section className="min-h-[70vh] flex items-center justify-center bg-background pt-32 pb-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-transparent" />
          <div className="container relative z-10 mx-auto px-4 max-w-3xl text-center">
            <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">404 — Service not found</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">We couldn't find that service.</h1>
            <p className="text-muted-foreground text-lg mb-10">
              The URL <code className="px-2 py-1 rounded bg-muted text-sm font-mono">/services/{slug}</code> doesn't match anything in our current capabilities. The closest match in what we ship today is below.
            </p>

            <Link
              href={`/services/${closest.slug}`}
              className="group block mx-auto max-w-xl mb-12 p-8 rounded-[2rem] border-2 border-primary/40 bg-card hover:border-primary hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 transition-all text-left"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Closest match</div>
              <div className="flex items-start gap-4">
                <span className={`w-14 h-14 rounded-2xl ${closest.color} flex items-center justify-center shrink-0`}>
                  <closest.icon className="w-7 h-7" />
                </span>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-1 group-hover:text-primary transition-colors">{closest.name}</h2>
                  <p className="text-muted-foreground">{closest.tagline}</p>
                </div>
              </div>
            </Link>

            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Or browse other capabilities</div>
            <div className="grid sm:grid-cols-2 gap-3 text-left mb-10">
              {otherSuggestions.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="flex items-center gap-3 p-4 rounded-2xl border bg-card hover:border-primary/50 hover:-translate-y-0.5 hover:shadow-md transition-all"
                >
                  <span className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center shrink-0`}>
                    <s.icon className="w-5 h-5" />
                  </span>
                  <span className="font-bold">{s.name}</span>
                </Link>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/services">
                <Button size="lg" className="h-14 px-8 text-lg">Browse all services</Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg">Talk to an architect</Button>
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  const heroVariant = heroVariantForSlug(service.slug);
  const processVariant = processVariantForSlug(service.slug);

  const jsonLdBlocks = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.description,
      provider: {
        "@type": "Organization",
        name: "Waplia Digital Solutions"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://waplia.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://waplia.com/services"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: service.name,
          item: `https://waplia.com/services/${service.slug}`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.slice(0, 4).map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    }
  ];

  return (
    <Layout>
      <SEO 
        title={`${service.name} Services`}
        description={service.description}
        jsonLd={jsonLdBlocks}
      />

      {/* Hero — variant: {heroVariant} */}
      {heroVariant === "split" && (
        <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-background">
          <div className={`absolute top-0 right-0 w-[800px] h-[800px] ${service.color.replace('text-', 'bg-')} opacity-10 blur-[120px] rounded-full transform translate-x-1/3 -translate-y-1/3`} />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="max-w-3xl">
                <RevealOnScroll>
                  <Link href="/services" className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2">&larr; All Services</Link>
                  <div className={`w-20 h-20 rounded-2xl ${service.color} flex items-center justify-center mb-8 shadow-lg shadow-black/5`}>
                    <service.icon className="w-10 h-10" />
                  </div>
                  <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">{service.name}</h1>
                  <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12">{service.tagline} {service.description}</p>
                  <div className="flex gap-4">
                    <Link href="/contact"><MagneticButton size="lg" className="h-16 px-10 text-lg">Discuss Your Project</MagneticButton></Link>
                  </div>
                </RevealOnScroll>
              </div>
              <div className="hidden lg:block relative">
                <RevealOnScroll delay={0.2}>
                  <div className="aspect-[4/3] rounded-[3rem] overflow-hidden border bg-card/50 p-4">
                    <img src={asset(`${service.slug}.webp`)} alt={service.name} loading="lazy" className="w-full h-full object-cover rounded-[2.5rem]" />
                  </div>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>
      )}

      {heroVariant === "fullbleed" && (
        <section className="relative pt-32 pb-32 md:pt-44 md:pb-44 overflow-hidden bg-background">
          <div className="absolute inset-0">
            <img src={asset(`${service.slug}.webp`)} alt="" aria-hidden="true" className="w-full h-full object-cover opacity-25 dark:opacity-15" />
            <div className={`absolute inset-0 bg-gradient-to-br ${service.color.replace('text-', 'from-')}/40 via-background/80 to-background`} />
            <div className="absolute inset-0 bg-background/60 backdrop-blur-[40px]" />
          </div>
          <div className="container relative z-10 mx-auto px-4 max-w-5xl text-center">
            <RevealOnScroll>
              <Link href="/services" className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2">&larr; All Services</Link>
              <div className={`mx-auto w-24 h-24 rounded-3xl ${service.color} flex items-center justify-center mb-10 shadow-2xl shadow-black/10`}>
                <service.icon className="w-12 h-12" />
              </div>
              <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.05]">{service.name}</h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-3xl mx-auto">{service.tagline} {service.description}</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact"><MagneticButton size="lg" className="h-16 px-10 text-lg">Discuss Your Project</MagneticButton></Link>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {heroVariant === "diagonal" && (
        <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-card border-b">
          <div className="absolute inset-0 opacity-60 dark:opacity-30" style={{ backgroundImage: `linear-gradient(135deg, transparent 0%, transparent 50%, var(--tw-gradient-stops, hsl(var(--primary) / 0.08)) 100%)` }} />
          <div className={`absolute -top-32 left-1/2 w-[700px] h-[700px] ${service.color.replace('text-', 'bg-')} opacity-10 blur-[140px] rounded-full -translate-x-1/2`} />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/10 blur-[120px] rounded-full" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-7">
                <RevealOnScroll>
                  <Link href="/services" className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2">&larr; All Services</Link>
                  <div className="flex items-center gap-5 mb-8">
                    <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center shadow-lg shadow-black/5`}>
                      <service.icon className="w-8 h-8" />
                    </div>
                    <div className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">{service.tagline}</div>
                  </div>
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.05]">{service.name}</h1>
                  <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-2xl">{service.description}</p>
                  <div className="flex gap-4">
                    <Link href="/contact"><MagneticButton size="lg" className="h-16 px-10 text-lg">Discuss Your Project</MagneticButton></Link>
                  </div>
                </RevealOnScroll>
              </div>
              <div className="lg:col-span-5 hidden lg:block">
                <RevealOnScroll delay={0.2}>
                  <div className="relative" style={{ transform: "rotate(-3deg)" }}>
                    <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden border-4 border-background shadow-2xl">
                      <img src={asset(`${service.slug}.webp`)} alt={service.name} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                    <div className={`absolute -bottom-6 -left-6 px-6 py-4 rounded-2xl ${service.color} shadow-xl border-4 border-background`}>
                      <div className="text-xs font-bold uppercase tracking-wider opacity-80">Tech stack</div>
                      <div className="text-lg font-bold">{service.techStack[0]} +{service.techStack.length - 1}</div>
                    </div>
                  </div>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>
      )}

      {heroVariant === "cardstack" && (
        <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-background">
          <div className={`absolute -top-40 -right-40 w-[700px] h-[700px] ${service.color.replace('text-', 'bg-')} opacity-10 blur-[120px] rounded-full`} />
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full" />
          <div className="container mx-auto px-4 relative z-10 max-w-6xl">
            <RevealOnScroll>
              <Link href="/services" className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2">&larr; All Services</Link>
            </RevealOnScroll>
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <RevealOnScroll>
                  <div className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full ${service.color} text-sm font-bold mb-8`}>
                    <service.icon className="w-5 h-5" /> {service.tagline}
                  </div>
                  <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.05]">{service.name}</h1>
                  <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-10">{service.description}</p>
                  <div className="flex gap-4">
                    <Link href="/contact"><MagneticButton size="lg" className="h-16 px-10 text-lg">Discuss Your Project</MagneticButton></Link>
                  </div>
                </RevealOnScroll>
              </div>
              <div className="lg:col-span-5 hidden lg:block">
                <RevealOnScroll delay={0.2}>
                  <div className="relative h-[420px]">
                    <div className="absolute top-0 right-0 w-72 aspect-[4/5] rounded-3xl overflow-hidden border-4 border-background shadow-2xl rotate-3 z-30">
                      <img src={asset(`${service.slug}.webp`)} alt={service.name} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                    <div className={`absolute top-12 right-20 w-72 aspect-[4/5] rounded-3xl ${service.color} border-4 border-background shadow-xl -rotate-3 z-20 p-6 flex flex-col justify-end`}>
                      <div className="text-xs font-bold uppercase tracking-wider opacity-70 mb-2">What we deliver</div>
                      <ul className="space-y-1.5">
                        {service.featuresList.slice(0, 3).map((f) => (
                          <li key={f} className="text-sm font-bold flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 shrink-0" /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="absolute top-24 right-40 w-72 aspect-[4/5] rounded-3xl bg-card border-4 border-background shadow-lg rotate-6 z-10" />
                  </div>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Area */}
      <section className="py-32 bg-card border-y">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Left Column */}
            <div className="lg:col-span-8 space-y-32">
              
              {/* Sub-services as tabs */}
              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-10">What we deliver</h2>
                <Tabs defaultValue={service.subServices[0]} className="w-full">
                  <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0 mb-8 justify-start">
                    {service.subServices.map((sub) => (
                      <TabsTrigger
                        key={sub}
                        value={sub}
                        className="px-5 py-3 rounded-2xl border bg-background data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary text-sm font-bold transition-all"
                      >
                        {sub}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {service.subServices.map((sub, i) => (
                    <TabsContent key={sub} value={sub} className="m-0 focus-visible:outline-none animate-in fade-in zoom-in duration-300">
                      <div className="rounded-3xl border bg-background p-8 md:p-10">
                        <div className="flex items-start gap-5 mb-6">
                          <div className={`w-12 h-12 rounded-2xl ${service.color} flex items-center justify-center shrink-0`}>
                            <Sparkles className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold mb-2">{sub}</h3>
                            <p className="text-muted-foreground text-base">A focused {service.name.toLowerCase()} engagement covering discovery, build, and rollout for {sub.toLowerCase()}.</p>
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3 mt-6">
                          {service.featuresList.slice(0, 4).map((feat) => (
                            <div key={feat} className="flex items-center gap-3 text-foreground">
                              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                              <span className="text-sm font-medium">{feat}</span>
                            </div>
                          ))}
                          <div className="flex items-center gap-3 text-foreground">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                            <span className="text-sm font-medium">Senior architect on every engagement</span>
                          </div>
                          <div className="flex items-center gap-3 text-foreground">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                            <span className="text-sm font-medium">Phase {i + 1} rollout playbook included</span>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </RevealOnScroll>

              {/* Pricing & engagement */}
              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-10">Pricing & engagement models</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {ENGAGEMENT_MODELS.map((m) => (
                    <div
                      key={m.name}
                      className={`rounded-3xl border p-8 flex flex-col ${m.highlight ? "bg-primary text-primary-foreground border-primary shadow-2xl shadow-primary/20" : "bg-background"}`}
                    >
                      <div className={`text-xs font-bold uppercase tracking-[0.2em] mb-3 ${m.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{m.name}</div>
                      <div className="text-3xl font-bold tracking-tight mb-3">{m.price}</div>
                      <p className={`text-sm mb-6 ${m.highlight ? "text-primary-foreground/90" : "text-muted-foreground"}`}>{m.best}</p>
                      <ul className="space-y-2 mb-8 flex-1">
                        {m.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${m.highlight ? "text-primary-foreground" : "text-primary"}`} />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href="/contact">
                        <Button variant={m.highlight ? "secondary" : "outline"} className="w-full h-12 font-bold">Discuss this model</Button>
                      </Link>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>

              {/* Case study spotlight */}
              {SPOTLIGHTS[service.slug] && (
                <RevealOnScroll>
                  <h2 className="text-3xl md:text-4xl font-bold mb-10">Case study spotlight</h2>
                  <div className="rounded-[2.5rem] border bg-background p-8 md:p-12 relative overflow-hidden">
                    <div className={`absolute -top-20 -right-20 w-72 h-72 rounded-full ${service.color.replace("text-", "bg-")} opacity-10 blur-3xl`} />
                    <div className="grid md:grid-cols-3 gap-8 items-center relative z-10">
                      <div className="md:col-span-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                          <Award className="w-4 h-4" /> Client outcome
                        </div>
                        <div className="text-xl font-bold mb-3">{SPOTLIGHTS[service.slug].client}</div>
                        <p className="text-muted-foreground text-lg leading-relaxed mb-6">{SPOTLIGHTS[service.slug].outcome}</p>
                        <blockquote className="border-l-4 border-primary pl-5 italic text-foreground text-lg">
                          "{SPOTLIGHTS[service.slug].quote}"
                          <div className="not-italic text-sm font-bold text-muted-foreground mt-2">— {SPOTLIGHTS[service.slug].author}</div>
                        </blockquote>
                      </div>
                      <div className="text-center md:text-right">
                        <div className="text-5xl md:text-6xl font-bold text-primary tracking-tight">{SPOTLIGHTS[service.slug].metric}</div>
                        <div className="text-sm text-muted-foreground font-bold uppercase tracking-wider mt-2">Headline result</div>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              )}

              {/* Process — variant per service slug */}
              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-10">Our {service.name} Process</h2>
                {processVariant === "timeline" && (
                  <ol className="relative border-l-2 border-primary/30 ml-4 space-y-10">
                    {service.processSteps.map((step, i) => (
                      <li key={i} className="pl-10 relative">
                        <span className="absolute -left-[1.05rem] top-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shadow-lg shadow-primary/30">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h4 className="text-2xl font-bold mb-2">{step.title}</h4>
                        <p className="text-muted-foreground text-lg leading-relaxed">{step.description}</p>
                      </li>
                    ))}
                  </ol>
                )}
                {processVariant === "grid" && (
                  <div className="grid sm:grid-cols-2 gap-5">
                    {service.processSteps.map((step, i) => (
                      <div key={i} className="p-7 rounded-3xl border bg-background hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/40 transition-all duration-300">
                        <div className={`w-12 h-12 rounded-2xl ${service.color} flex items-center justify-center font-bold mb-5`}>
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                      </div>
                    ))}
                  </div>
                )}
                {processVariant === "alternating" && (
                  <div className="space-y-6">
                    {service.processSteps.map((step, i) => (
                      <div
                        key={i}
                        className={`flex flex-col md:flex-row gap-6 p-8 rounded-3xl border bg-background ${i % 2 === 1 ? "md:flex-row-reverse md:text-right" : ""}`}
                      >
                        <div className={`shrink-0 w-24 h-24 rounded-3xl ${service.color} flex items-center justify-center text-3xl font-bold`}>
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-2xl font-bold mb-3">{step.title}</h4>
                          <p className="text-muted-foreground text-lg leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {processVariant === "checklist" && (
                  <div className="rounded-3xl border bg-background divide-y">
                    {service.processSteps.map((step, i) => (
                      <div key={i} className="flex items-start gap-5 p-6 md:p-7 hover:bg-muted/40 transition-colors">
                        <div className="shrink-0 w-10 h-10 rounded-full border-2 border-primary text-primary flex items-center justify-center font-bold text-sm">
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold mb-1.5">{step.title}</h4>
                          <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                        </div>
                        <CheckCircle2 className="w-5 h-5 text-primary/40 shrink-0 mt-1.5" />
                      </div>
                    ))}
                  </div>
                )}
              </RevealOnScroll>
              
              {/* FAQ */}
              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-10">Common Questions</h2>
                <Accordion type="single" collapsible className="w-full space-y-4">
                  {faqs.slice(0, 4).map((faq, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border bg-background rounded-2xl px-6">
                      <AccordionTrigger className="text-left text-lg font-bold hover:no-underline py-6">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </RevealOnScroll>

            </div>

            {/* Right Column / Sidebar */}
            <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-32 h-fit">
              <RevealOnScroll delay={0.2}>
                <div className="p-8 rounded-[2rem] bg-background border shadow-lg">
                  <h3 className="font-bold text-xl mb-6 flex items-center gap-3">
                    <Code2 className="w-6 h-6 text-primary" /> Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.techStack.map(tech => (
                      <span key={tech} className="px-4 py-2 rounded-xl bg-muted text-sm font-bold text-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
              
              <RevealOnScroll delay={0.3}>
                <div className="p-8 rounded-[2rem] bg-background border shadow-lg">
                  <h3 className="font-bold text-xl mb-6 flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-primary" /> Enterprise Grade
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary" /> Dedicated architecture team
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary" /> ISO 27001 compliant process
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary" /> Rigorous QA automation
                    </li>
                  </ul>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={0.4}>
                <div className={`p-10 rounded-[2rem] ${service.color.replace('text-', 'bg-')} border border-primary/20 shadow-xl relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent mix-blend-overlay"></div>
                  <h3 className="font-bold text-2xl mb-4 text-foreground relative z-10">Ready to start?</h3>
                  <p className="text-foreground/80 mb-8 text-lg relative z-10">
                    Our engineers are ready to build your next big product. Let's scope it out.
                  </p>
                  <Link href="/contact" className="relative z-10 block">
                    <Button className="w-full h-14 text-lg">Talk to an Architect</Button>
                  </Link>
                </div>
              </RevealOnScroll>
            </div>

          </div>
        </div>
      </section>
      
      {/* Related Services */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl font-bold mb-10">Explore other capabilities</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {services.filter(s => s.slug !== slug).slice(0, 4).map(s => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="px-6 py-3 rounded-full border bg-card hover:border-primary/50 font-bold transition-all flex items-center gap-2">
                <s.icon className="w-4 h-4 text-primary" />
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
