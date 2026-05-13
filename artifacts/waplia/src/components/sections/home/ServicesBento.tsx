import { services } from "@/data/services";
import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";

export function ServicesBento() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16 md:flex justify-between items-end">
          <div className="max-w-2xl">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">Expertise across the entire stack.</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">We provide end-to-end engineering capabilities, from strategy and design to scalable backend architecture.</p>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.2}>
            <Link href="/services" className="hidden md:flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all mt-6 md:mt-0">
              View all capabilities <ArrowRight className="w-5 h-5" />
            </Link>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {services.map((service, i) => {
            const isLarge = i === 0 || i === 3;
            
            return (
              <RevealOnScroll 
                key={service.slug} 
                delay={i * 0.1}
                className={`group ${isLarge ? 'lg:col-span-2' : 'col-span-1'} relative`}
              >
                <Link href={`/services/${service.slug}`} className="block h-full">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-border to-transparent p-[1px] transition-all duration-300 group-hover:from-primary/50 group-hover:to-transparent">
                    <div className="h-full w-full bg-card rounded-[23px] p-8 flex flex-col relative overflow-hidden">
                      <div className={`absolute -right-12 -top-12 w-48 h-48 rounded-full ${service.color.replace('text-', 'bg-')} opacity-10 blur-3xl transition-transform duration-700 group-hover:scale-150`} />
                      
                      <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-6 transition-transform group-hover:-translate-y-2`}>
                        <service.icon className="w-7 h-7" />
                      </div>
                      
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors z-10">{service.name}</h3>
                      <p className="text-muted-foreground mb-6 line-clamp-2 lg:line-clamp-3 z-10">{service.description}</p>
                      
                      <div className="flex items-center gap-2 text-sm font-medium text-foreground mt-auto z-10 group-hover:text-primary transition-colors">
                        Learn more <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>
        
        <Link href="/services" className="md:hidden flex items-center justify-center gap-2 text-primary font-medium hover:underline mt-10">
          View all capabilities <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
