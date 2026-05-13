import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { trendingSolutions } from "@/data/trendingSolutions";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import heroImg from "@/assets/images/trending-hero.png";

export default function TrendingSolutions() {
  return (
    <Layout>
      <SEO
        title="Trending Solutions for 2026"
        description="The solution patterns we are building most for our clients — AI agents, generative AI apps, headless commerce, telehealth, fintech, and modern data platforms."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Trending Solutions",
          description: "Trending solution patterns Waplia is building in 2026.",
        }}
      />

      <section className="relative min-h-[60vh] flex items-center pt-32 pb-24 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] z-10" />
          <img src={heroImg} alt="Trending Technologies" className="w-full h-full object-cover" />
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

      <section className="py-32 bg-card border-y">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendingSolutions.map((s, i) => (
              <RevealOnScroll key={s.slug} delay={i * 0.1}>
                <div className="group h-full bg-background border border-border hover:border-primary/50 rounded-[2.5rem] p-10 transition-all hover:shadow-2xl hover:shadow-primary/5 flex flex-col relative overflow-hidden">
                  <div className={`absolute -right-12 -top-12 w-40 h-40 rounded-full ${s.color.replace('text-', 'bg-')} opacity-10 blur-3xl transition-transform duration-700 group-hover:scale-150`} />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className={`w-16 h-16 rounded-2xl ${s.color} flex items-center justify-center mb-8 transition-transform group-hover:-translate-y-2`}>
                      <s.icon className="w-8 h-8" />
                    </div>
                    
                    <h3 className="text-3xl font-bold mb-4">{s.name}</h3>
                    <p className="text-base font-bold text-foreground mb-4 leading-relaxed">{s.tagline}</p>
                    <p className="text-lg text-muted-foreground mb-10 flex-1 leading-relaxed">{s.description}</p>
                    
                    <div className="pt-8 border-t mt-auto">
                      <Link
                        href={`/services/${s.relatedService}`}
                        className="text-lg font-bold text-primary inline-flex items-center gap-2 group-hover:gap-4 transition-all"
                      >
                        Explore the practice <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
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
