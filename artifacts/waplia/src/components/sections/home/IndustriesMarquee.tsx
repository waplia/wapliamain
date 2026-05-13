import { industries } from "@/data/industries";
import { Link } from "wouter";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";

export function IndustriesMarquee() {
  return (
    <section className="py-24 bg-card border-y overflow-hidden">
      <div className="container mx-auto px-4 mb-16 text-center max-w-3xl">
        <RevealOnScroll>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Built for complex domains.</h2>
          <p className="text-lg text-muted-foreground">We understand the specific regulatory, technical, and market challenges of your industry.</p>
        </RevealOnScroll>
      </div>
      
      <div className="relative w-full overflow-hidden mb-8">
        <div className="flex w-max gap-8 animate-marquee hover:pause px-4">
          {[...industries, ...industries].map((ind, i) => (
            <Link key={i} href="/industries" className="shrink-0 flex items-center gap-3 px-6 py-4 rounded-2xl bg-background border hover:border-primary/50 hover:shadow-md transition-all group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <ind.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
              </div>
              <span className="font-bold whitespace-nowrap">{ind.name}</span>
            </Link>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-card to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-card to-transparent" />
      </div>
    </section>
  );
}
