import { useEffect } from "react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { Link, useParams, useLocation } from "wouter";
import { ArrowRight, CheckCircle2, Code2, ShieldCheck, Zap } from "lucide-react";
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

export default function ServiceDetail() {
  const { slug } = useParams();
  const [, setLocation] = useLocation();

  const service = services.find((s) => s.slug === slug);

  useEffect(() => {
    if (!service && slug) {
      setLocation("/services");
    }
  }, [service, slug, setLocation]);

  if (!service) {
    return null;
  }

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

      {/* Hero */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-background">
        <div className={`absolute top-0 right-0 w-[800px] h-[800px] ${service.color.replace('text-', 'bg-')} opacity-10 blur-[120px] rounded-full transform translate-x-1/3 -translate-y-1/3`} />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-3xl">
              <RevealOnScroll>
                <Link href="/services" className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2">
                  &larr; All Services
                </Link>
                <div className={`w-20 h-20 rounded-2xl ${service.color} flex items-center justify-center mb-8 shadow-lg shadow-black/5`}>
                  <service.icon className="w-10 h-10" />
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">{service.name}</h1>
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12">
                  {service.tagline} {service.description}
                </p>
                <div className="flex gap-4">
                  <Link href="/contact">
                    <MagneticButton size="lg" className="h-16 px-10 text-lg">Discuss Your Project</MagneticButton>
                  </Link>
                </div>
              </RevealOnScroll>
            </div>
            
            <div className="hidden lg:block relative">
              <RevealOnScroll delay={0.2}>
                <div className="aspect-[4/3] rounded-[3rem] overflow-hidden border bg-card/50 p-4">
                  <img
                    src={asset(`${service.slug}.png`)}
                    alt={service.name}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-[2.5rem]"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-32 bg-card border-y">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Left Column */}
            <div className="lg:col-span-8 space-y-32">
              
              {/* Deliverables Grid */}
              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-10">What we deliver</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {service.subServices.map((sub, i) => (
                    <div key={i} className="flex items-start gap-4 p-6 rounded-2xl border bg-background hover:border-primary/50 transition-colors">
                      <div className={`w-10 h-10 rounded-full ${service.color} flex items-center justify-center shrink-0`}>
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-lg text-foreground mt-1.5">{sub}</span>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>

              {/* Process */}
              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-10">Our {service.name} Process</h2>
                <div className="space-y-6">
                  {service.processSteps.map((step, i) => (
                    <div key={i} className="flex gap-8 p-8 rounded-3xl border bg-background relative overflow-hidden group">
                      <div className="absolute left-0 top-0 bottom-0 w-2 bg-muted group-hover:bg-primary transition-colors" />
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center shrink-0 font-bold text-2xl group-hover:text-primary transition-colors">
                        0{i + 1}
                      </div>
                      <div>
                        <h4 className="text-2xl font-bold mb-3">{step.title}</h4>
                        <p className="text-muted-foreground text-lg leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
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
                <div className={`p-10 rounded-[2rem] ${service.color.replace('text-', 'bg-').replace('/10', '/10')} border border-primary/20 shadow-xl relative overflow-hidden`}>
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
