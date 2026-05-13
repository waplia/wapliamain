import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { services } from "@/data/services";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";

export default function Services() {
  return (
    <Layout>
      <SEO 
        title="Our Services - Software Engineering"
        description="Comprehensive software engineering services including Mobile App Development, AI/ML, Custom Software, Cloud, and Cybersecurity."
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

      <section className="py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {services.map((service, idx) => (
              <RevealOnScroll 
                key={service.slug} 
                delay={idx * 0.1}
              >
                <div className="group h-full border rounded-[2.5rem] p-10 lg:p-12 bg-card hover:bg-accent/40 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all flex flex-col relative overflow-hidden">
                  <div className={`absolute -right-20 -top-20 w-64 h-64 rounded-full ${service.color.replace('text-', 'bg-')} opacity-5 blur-3xl transition-transform duration-700 group-hover:scale-150`} />
                  
                  <div className="flex flex-col h-full relative z-10">
                    <div className={`w-20 h-20 rounded-2xl ${service.color} flex items-center justify-center mb-8 transition-transform group-hover:-translate-y-2`}>
                      <service.icon className="w-10 h-10" />
                    </div>
                    
                    <h2 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">{service.name}</h2>
                    <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>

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
