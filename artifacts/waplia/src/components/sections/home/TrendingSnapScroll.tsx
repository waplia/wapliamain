import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { trendingSolutions } from "@/data/trendingSolutions";

export function TrendingSnapScroll() {
  return (
    <section className="py-32 bg-card border-y">
      <div className="container mx-auto px-4 mb-16 max-w-4xl text-center">
        <RevealOnScroll>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Trending in 2026
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">What we're building right now.</h2>
          <p className="text-xl text-muted-foreground">The battle-tested architectural patterns our teams ship most often this year.</p>
        </RevealOnScroll>
      </div>
      
      <div className="w-full overflow-hidden">
        <div className="flex gap-6 px-4 md:px-8 lg:px-12 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory hide-scrollbar">
          {trendingSolutions.map((s, i) => (
            <RevealOnScroll
              key={s.slug}
              delay={i * 0.1}
              className="snap-start shrink-0 w-[300px] md:w-[400px]"
            >
              <Link href="/trending-solutions">
                <div className="h-full bg-background border border-border hover:border-primary/30 rounded-3xl p-8 hover:shadow-xl transition-all flex flex-col group cursor-pointer">
                  <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center mb-8`}>
                    <s.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{s.name}</h3>
                  <p className="text-muted-foreground mb-8 flex-1">{s.tagline}</p>
                  
                  <div className="mt-auto flex items-center gap-2 text-sm font-medium text-primary">
                    Explore pattern <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
      
      <div className="text-center mt-8">
        <Link href="/trending-solutions">
          <Button variant="outline" size="lg" className="rounded-full">View All Trending Solutions <ArrowRight className="ml-2 w-4 h-4" /></Button>
        </Link>
      </div>
    </section>
  );
}
