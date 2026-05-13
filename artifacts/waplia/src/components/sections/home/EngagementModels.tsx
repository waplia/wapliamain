import { motion } from "framer-motion";
import { engagementModels } from "@/data/engagementModels";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

export function EngagementModels() {
  return (
    <section className="py-32 bg-background border-t">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Flexible engagement models.</h2>
            <p className="text-xl text-muted-foreground">We adapt to your operational needs. Whether you need a fully autonomous product team or specialized engineers to augment your staff.</p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {engagementModels.map((model, i) => (
            <RevealOnScroll key={model.id} delay={i * 0.1}>
              <div className="h-full border border-border bg-card rounded-3xl p-8 hover:border-primary/50 hover:shadow-xl transition-all flex flex-col group">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{model.name}</h3>
                <p className="text-muted-foreground mb-6 min-h-[48px]">{model.description}</p>
                
                <div className="bg-muted/50 rounded-xl p-4 mb-8">
                  <div className="text-sm font-bold uppercase tracking-wider text-foreground mb-1">Ideal For</div>
                  <div className="text-sm text-muted-foreground">{model.idealFor}</div>
                </div>

                <ul className="space-y-4 mb-10 flex-1">
                  {model.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/hire-developers" className="mt-auto">
                  <Button variant="outline" className="w-full h-12 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    Discuss this model
                  </Button>
                </Link>
              </div>
            </RevealOnScroll>
          ))}
        </div>
        
        <div className="text-center">
          <Link href="/contact" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all text-lg">
            Let's find the right model for you <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
