import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { industries } from "@/data/industries";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import heroImg from "@/assets/images/industries-hero.png";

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
          <img src={heroImg} alt="Industries" className="w-full h-full object-cover" />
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
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind, i) => (
              <RevealOnScroll key={ind.slug} delay={i * 0.05}>
                <div className="group p-10 rounded-[2.5rem] border bg-background hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 transition-all flex flex-col h-full">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <ind.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4">{ind.name}</h3>
                  <p className="text-muted-foreground text-lg mb-10 flex-1 leading-relaxed">{ind.description}</p>
                  
                  <div className="space-y-4 pt-8 border-t">
                    <h4 className="font-bold text-sm uppercase tracking-wider text-foreground mb-6">Key Solutions</h4>
                    {ind.useCases.map((useCase, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-base font-medium text-foreground">{useCase}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
          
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
