import { Link } from "wouter";
import { ArrowRight, TrendingUp, Layers } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { trendingSolutions } from "@/data/trendingSolutions";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import heroImg from "@/assets/images/trending-hero.webp";

const solutionDetail: Record<string, { roi: { label: string; value: string }[]; techStack: string[]; deepDive: string }> = {
  "ai-agents": {
    roi: [
      { label: "Tickets deflected", value: "62%" },
      { label: "Hours saved / agent / wk", value: "11h" },
      { label: "Time-to-first-value", value: "6 wks" },
    ],
    techStack: ["LangGraph", "OpenAI / Anthropic", "Pinecone", "Temporal", "Postgres", "Datadog"],
    deepDive: "We design agent architectures around durable execution, observable tool calls, and human-in-the-loop checkpoints — so production agents are trustworthy from day one rather than fragile demos.",
  },
  "generative-ai-apps": {
    roi: [
      { label: "Avg content cost", value: "−74%" },
      { label: "Eval coverage", value: "94%" },
      { label: "Latency p95", value: "<1.4s" },
    ],
    techStack: ["LlamaIndex", "RAG pipelines", "pgvector", "Bedrock", "LangSmith", "Next.js"],
    deepDive: "Our gen-AI builds pair RAG with rigorous evaluation harnesses, prompt versioning, and grounded UX patterns so the experience stays trustworthy as the model and corpus evolve.",
  },
  "workflow-automation": {
    roi: [
      { label: "Manual hours removed", value: "1.8k/mo" },
      { label: "Process error rate", value: "−91%" },
      { label: "ROI in year-1", value: "5.2x" },
    ],
    techStack: ["Temporal", "Retool", "Zapier", "n8n", "Postgres", "Kafka"],
    deepDive: "We replace brittle scripts with observable, restartable workflows. Every step is auditable, every retry is safe, and every change ships with a rollback path.",
  },
  "headless-commerce": {
    roi: [
      { label: "Mobile conversion", value: "+41%" },
      { label: "LCP", value: "1.1s" },
      { label: "Time-to-launch", value: "9 wks" },
    ],
    techStack: ["Shopify Hydrogen", "Medusa", "Algolia", "Cloudflare", "Stripe", "Sanity"],
    deepDive: "We compose modern storefronts that load fast, rank well, and scale through peak events. Brand teams get full creative control without merging code.",
  },
  "telehealth-platforms": {
    roi: [
      { label: "Visit no-show rate", value: "−38%" },
      { label: "Onboarding time", value: "−82%" },
      { label: "HIPAA audit pass", value: "100%" },
    ],
    techStack: ["FHIR / HL7", "Twilio Video", "AWS HIPAA", "React Native", "Postgres", "Vault"],
    deepDive: "Care delivery platforms designed around clinician workflows, regulatory boundaries, and the realities of intermittent connectivity in real-world care settings.",
  },
  "fintech-products": {
    roi: [
      { label: "Onboarding KYC pass", value: "94%" },
      { label: "Auth fraud", value: "−68%" },
      { label: "Regulatory time-to-market", value: "−45%" },
    ],
    techStack: ["Plaid", "Stripe", "Persona", "Kafka", "Vault", "Snowflake"],
    deepDive: "Bank-grade architectures with end-to-end audit trails, ledger consistency, and embedded compliance controls — built so growth and trust scale together.",
  },
  "support-chatbots": {
    roi: [
      { label: "L1 deflection", value: "58%" },
      { label: "CSAT delta", value: "+8 pts" },
      { label: "Cost / contact", value: "−61%" },
    ],
    techStack: ["LangChain", "Zendesk APIs", "OpenAI", "pgvector", "Sentry", "Next.js"],
    deepDive: "Customer support agents grounded in your real knowledge base, with safe escalation, brand tone, and constant offline evaluation against historical tickets.",
  },
  "data-platforms": {
    roi: [
      { label: "Time-to-insight", value: "−72%" },
      { label: "Pipeline cost", value: "−40%" },
      { label: "Self-serve adoption", value: "3x" },
    ],
    techStack: ["Snowflake", "dbt", "Fivetran", "Airbyte", "Looker", "Cube.dev"],
    deepDive: "Modern data stacks plus customer-facing analytics that turn product telemetry into a recurring revenue surface, not a back-office cost center.",
  },
};

export default function TrendingSolutions() {
  return (
    <Layout>
      <SEO
        title="Trending Solutions for 2026"
        description="The solution patterns we are building most for our clients — AI agents, generative AI apps, headless commerce, telehealth, fintech, and modern data platforms."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Trending Solutions", item: "https://waplia.com/trending-solutions" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Trending Solutions",
            description: "Trending solution patterns Waplia is building in 2026.",
            url: "https://waplia.com/trending-solutions",
          },
        ]}
      />

      <section className="relative min-h-[60vh] flex items-center pt-32 pb-24 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Trending Technologies" loading="eager" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] z-10" />
          <div className="absolute -top-32 left-1/3 w-[600px] h-[600px] bg-cyan-500/20 blur-[140px] rounded-full z-10" />
          <div className="absolute -bottom-32 -right-32 w-[700px] h-[700px] bg-primary/20 blur-[140px] rounded-full z-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-background/50 via-transparent to-background z-10" />
        </div>

        <div className="container relative z-10 mx-auto px-4 max-w-5xl text-center">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-bold mb-8 uppercase tracking-wider text-primary">
              What we're building right now
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              Trending solutions <br/>for 2026.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              The product patterns our teams ship most often this year. Each one is a battle-tested
              shape — not a buzzword — that maps to a real engagement model.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-20 bg-background border-b">
        <div className="container mx-auto px-4 max-w-6xl">
          <RevealOnScroll>
            <div className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6 text-center">Jump to a pattern</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {trendingSolutions.map((s, i) => (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="group flex items-center gap-3 px-4 py-3 rounded-2xl border bg-card hover:border-primary/40 hover:bg-muted transition-all"
                >
                  <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center shrink-0`}>
                    <s.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">0{i + 1}</div>
                    <div className="text-sm font-bold truncate group-hover:text-primary transition-colors">{s.name}</div>
                  </div>
                </a>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-32 bg-card border-y">
        <div className="container mx-auto px-4 max-w-6xl space-y-24">
          {trendingSolutions.map((s, i) => {
            const d = solutionDetail[s.slug];
            const reverse = i % 2 === 1;
            return (
              <RevealOnScroll key={s.slug} delay={0.05}>
                <article id={s.slug} className="grid lg:grid-cols-12 gap-12 items-stretch scroll-mt-32">
                  <div className={`lg:col-span-7 flex flex-col ${reverse ? "lg:order-2" : ""}`}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center`}>
                        <s.icon className="w-7 h-7" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Pattern 0{i + 1}</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{s.name}</h2>
                    <p className="text-lg md:text-xl font-bold text-foreground mb-4">{s.tagline}</p>
                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">{s.description}</p>
                    {d && <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">{d.deepDive}</p>}
                    {d && (
                      <div className="mb-8">
                        <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-primary" /> Tech stack
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {d.techStack.map((t) => (
                            <span key={t} className="px-3 py-1.5 rounded-lg bg-muted text-foreground text-xs font-bold">{t}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="mt-auto">
                      <Link
                        href={`/services/${s.relatedService}`}
                        className="inline-flex items-center gap-2 text-base font-bold text-primary hover:gap-4 transition-all"
                      >
                        Explore the practice <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                  <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
                    <div className="rounded-[2.5rem] border bg-background p-8 h-full flex flex-col">
                      <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-6 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-primary" /> Real ROI we've delivered
                      </div>
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        {d?.roi.map((r) => (
                          <div key={r.label} className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-primary tracking-tight">{r.value}</div>
                            <div className="text-xs font-medium text-muted-foreground mt-2 leading-tight">{r.label}</div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-auto pt-6 border-t">
                        <Link href="/contact" className="block">
                          <MagneticButton size="lg" className="w-full h-14">Talk to a specialist</MagneticButton>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Have a different shape in mind?</h2>
            <p className="text-xl text-muted-foreground mb-12">
              Tell us what you're building. We'll match you with the right team within 24 hours.
            </p>
            <Link href="/contact">
              <MagneticButton size="lg" className="h-16 px-10 text-lg shadow-xl shadow-primary/20">
                Talk to an architect <ArrowRight className="ml-2 w-5 h-5" />
              </MagneticButton>
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </Layout>
  );
}
