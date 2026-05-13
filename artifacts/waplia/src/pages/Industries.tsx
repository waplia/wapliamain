import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { industries } from "@/data/industries";
import { ArrowRight, CheckCircle2, ShieldCheck, Layers, Award } from "lucide-react";
import { Link } from "wouter";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImg from "@/assets/images/industries-hero.webp";

const industryDetail: Record<string, { regulations: string[]; techStack: string[]; spotlight: { client: string; outcome: string; metric: string } }> = {
  healthcare: {
    regulations: ["HIPAA", "HITECH", "FDA 21 CFR Part 11", "GDPR Health Data"],
    techStack: ["FHIR / HL7", "AWS HIPAA Cloud", "Azure Healthcare APIs", "React Native", "Postgres", "Vault"],
    spotlight: { client: "National Telehealth Network", outcome: "Cut clinician onboarding from 11 days to under 2 hours.", metric: "−82% onboarding time" },
  },
  fintech: {
    regulations: ["PCI-DSS", "SOC 2 Type II", "PSD2 / Open Banking", "AML / KYC"],
    techStack: ["Stripe / Adyen", "Plaid", "Kafka", "Java / Kotlin", "Snowflake", "HashiCorp Vault"],
    spotlight: { client: "Series-B Lending Platform", outcome: "Built loan origination pipeline that processes $2.4B/yr.", metric: "$2.4B/yr volume" },
  },
  ecommerce: {
    regulations: ["PCI-DSS", "GDPR", "CCPA", "ADA / WCAG 2.2"],
    techStack: ["Shopify Hydrogen", "Medusa", "Algolia", "Next.js", "GraphQL", "Cloudflare"],
    spotlight: { client: "Global Apparel Brand", outcome: "Replatformed to headless commerce, lifting mobile conversion 41%.", metric: "+41% conversion" },
  },
  education: {
    regulations: ["FERPA", "COPPA", "GDPR-K", "ADA / WCAG 2.2"],
    techStack: ["Canvas LTI", "WebRTC", "Postgres", "React", "Mux Video", "Auth0"],
    spotlight: { client: "Top-100 University", outcome: "Migrated 28k students to a unified learning platform in one term.", metric: "28k learners" },
  },
  logistics: {
    regulations: ["DOT / FMCSA", "ELD Mandate", "GDPR", "ISO 28000 (supply chain)"],
    techStack: ["Mapbox", "Kafka", "Go / Rust", "Snowflake", "Kubernetes", "Twilio"],
    spotlight: { client: "Mid-Mile Carrier (US)", outcome: "AI route optimization reduced empty miles by 23% across the fleet.", metric: "−23% empty miles" },
  },
  "real-estate": {
    regulations: ["RESPA", "Fair Housing", "GDPR", "ADA"],
    techStack: ["MLS APIs", "Next.js", "Mapbox", "Postgres + PostGIS", "Stripe", "Twilio"],
    spotlight: { client: "PropTech Marketplace", outcome: "Launched a multi-region listing platform in 14 weeks.", metric: "14-week launch" },
  },
  travel: {
    regulations: ["GDPR", "PCI-DSS", "PNR / IATA Standards"],
    techStack: ["Amadeus / Sabre APIs", "Redis", "Elasticsearch", "GraphQL", "Stripe", "Algolia"],
    spotlight: { client: "Luxury Hotel Group", outcome: "Direct-booking engine replaced OTA dependency for 60% of revenue.", metric: "60% direct bookings" },
  },
  manufacturing: {
    regulations: ["ISO 9001 / 27001", "OSHA", "REACH", "RoHS"],
    techStack: ["Azure IoT", "OPC-UA", "MQTT", "InfluxDB", "Grafana", "Python ML"],
    spotlight: { client: "Industrial OEM", outcome: "Predictive maintenance avoided $11M in unplanned downtime year-1.", metric: "$11M saved" },
  },
  media: {
    regulations: ["DMCA", "GDPR", "COPPA", "Content Moderation Standards"],
    techStack: ["Mux Video", "Cloudflare Stream", "Next.js", "Algolia", "Stripe", "Postgres"],
    spotlight: { client: "Streaming Studio", outcome: "Custom CMS shipped a 4-platform launch in 9 weeks.", metric: "4 platforms, 9 weeks" },
  },
  automotive: {
    regulations: ["ISO 26262 (functional safety)", "UNECE WP.29", "GDPR"],
    techStack: ["AWS IoT FleetWise", "MQTT", "React Native", "Kotlin / Swift", "Snowflake"],
    spotlight: { client: "EV Charging Network", outcome: "Connected-vehicle app supports 180k daily active drivers.", metric: "180k DAU" },
  },
  "food-beverage": {
    regulations: ["FDA / FSMA", "PCI-DSS", "GDPR", "Local Health Codes"],
    techStack: ["Square / Toast APIs", "React Native", "Twilio", "Postgres", "Algolia"],
    spotlight: { client: "Multi-brand QSR", outcome: "Rolled out unified ordering across 1,200 stores in 4 months.", metric: "1,200 locations" },
  },
  "on-demand": {
    regulations: ["GDPR", "PCI-DSS", "Local Gig-Worker Compliance"],
    techStack: ["Mapbox", "Twilio", "Stripe Connect", "Kotlin / Swift", "Kafka", "Redis"],
    spotlight: { client: "Home-Services Marketplace", outcome: "Real-time dispatch lifted booking completion to 94%.", metric: "94% completion" },
  },
};

export default function Industries() {
  return (
    <Layout>
      <SEO
        title="Industries We Serve"
        description="Waplia delivers specialized software engineering solutions for Healthcare, FinTech, eCommerce, Logistics, and more."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Industries", item: "https://waplia.com/industries" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Industries We Serve",
            url: "https://waplia.com/industries",
            hasPart: industries.map((i) => ({
              "@type": "Service",
              name: i.name,
              description: i.description,
            })),
          },
        ]}
      />

      <section className="relative min-h-[60vh] flex items-center pt-32 pb-24 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] z-10" />
          <img src={heroImg} alt="Industries" loading="eager" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10 mx-auto px-4 max-w-5xl text-center">
          <RevealOnScroll>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Domain Expertise</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              We build software that understands your business context. Our cross-functional teams have deep experience navigating the technical and regulatory requirements of complex industries.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-32 bg-card border-y relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <div className="text-center mb-16">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Pick an industry to see how we work</h2>
              <p className="text-xl text-muted-foreground">Each panel breaks down the regulations we navigate, the stack we lean on, and a real client outcome.</p>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={0.1}>
            <Accordion type="single" collapsible className="space-y-4">
              {industries.map((ind) => {
                const detail = industryDetail[ind.slug];
                return (
                  <AccordionItem key={ind.slug} value={ind.slug} className="border bg-background rounded-3xl px-6 md:px-8">
                    <AccordionTrigger className="py-6 hover:no-underline">
                      <div className="flex items-center gap-5 text-left">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                          <ind.icon className="w-7 h-7 text-primary" />
                        </div>
                        <div>
                          <div className="text-xl md:text-2xl font-bold">{ind.name}</div>
                          <div className="text-sm md:text-base text-muted-foreground line-clamp-1 mt-1">{ind.description}</div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-8 pt-2">
                      <div className="grid lg:grid-cols-3 gap-8">
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                            <Layers className="w-4 h-4 text-primary" /> Solutions we ship
                          </h4>
                          <ul className="space-y-3">
                            {ind.useCases.map((u) => (
                              <li key={u} className="flex items-start gap-2 text-foreground">
                                <CheckCircle2 className="w-4 h-4 text-primary mt-1 shrink-0" />
                                <span className="text-base">{u}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-primary" /> Regulations & compliance
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {detail?.regulations.map((r) => (
                              <span key={r} className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold">
                                {r}
                              </span>
                            ))}
                          </div>
                          <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mt-6 mb-4">Tech we use</h4>
                          <div className="flex flex-wrap gap-2">
                            {detail?.techStack.map((t) => (
                              <span key={t} className="px-3 py-1.5 rounded-lg bg-muted text-foreground text-xs font-bold">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        {detail && (
                          <div className="rounded-2xl border bg-card p-6 flex flex-col">
                            <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                              <Award className="w-4 h-4 text-primary" /> Client spotlight
                            </div>
                            <div className="text-lg font-bold mb-2">{detail.spotlight.client}</div>
                            <p className="text-muted-foreground text-base leading-relaxed mb-4 flex-1">{detail.spotlight.outcome}</p>
                            <div className="text-3xl font-bold text-primary tracking-tight">{detail.spotlight.metric}</div>
                          </div>
                        )}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <div className="mt-24 p-12 rounded-[3rem] bg-primary relative overflow-hidden text-center max-w-4xl mx-auto">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
              <h3 className="text-3xl md:text-5xl font-bold mb-6 text-white relative z-10">Don't see your industry?</h3>
              <p className="text-xl text-white/80 mb-10 relative z-10">Our core engineering principles apply across all domains. Let's discuss your specific needs.</p>
              <Link href="/contact" className="relative z-10">
                <MagneticButton className="bg-white text-primary hover:bg-white/90 h-14 px-8 text-lg">
                  Start a conversation <ArrowRight className="w-5 h-5 ml-2" />
                </MagneticButton>
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </Layout>
  );
}
