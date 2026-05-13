import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { CheckCircle2 } from "lucide-react";

export function ProcessTimeline() {
  const steps = [
    { num: "01", title: "Discovery & Architecture", desc: "We align on business goals, map out the user journeys, and define a scalable, future-proof technical architecture." },
    { num: "02", title: "UI/UX & Prototyping", desc: "Our design team crafts intuitive, high-fidelity prototypes that bring the product vision to life before writing code." },
    { num: "03", title: "Agile Engineering", desc: "Two-week sprints. Transparent communication. Clean, documented, and test-driven code delivered continuously." },
    { num: "04", title: "Rigorous QA", desc: "Automated end-to-end testing, manual QA, and security audits ensure enterprise-grade reliability." },
    { num: "05", title: "Deployment & CI/CD", desc: "Zero-downtime deployments utilizing modern DevOps practices and containerized infrastructure." },
    { num: "06", title: "Scale & Optimize", desc: "Post-launch monitoring, performance tuning, and continuous iteration to support growth." },
  ];

  return (
    <section className="py-32 bg-card border-y relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-24">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">How we build.</h2>
            <p className="text-xl text-muted-foreground">A battle-tested engineering process designed for transparency, speed, and quality.</p>
          </RevealOnScroll>
        </div>

        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          <div className="space-y-16 relative">
            {steps.map((step, i) => {
              const isEven = i % 2 !== 0;
              return (
                <RevealOnScroll key={i} delay={0.1}>
                  <div className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    
                    {/* Center Node */}
                    <div className="absolute left-8 md:left-1/2 w-16 h-16 bg-background border-2 border-primary rounded-full flex items-center justify-center -translate-x-1/2 shrink-0 z-10 shadow-lg shadow-primary/20">
                      <span className="font-bold text-xl text-primary">{step.num}</span>
                    </div>

                    {/* Content Card */}
                    <div className={`ml-24 md:ml-0 md:w-1/2 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                      <div className="glass p-8 rounded-3xl hover:border-primary/30 transition-colors">
                        <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                        <p className="text-muted-foreground text-lg leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
