import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { trendingSolutions } from "@/data/trendingSolutions";

export default function TrendingSolutions() {
  return (
    <Layout>
      <SEO
        title="Trending Solutions"
        description="The solution patterns we are building most for our clients in 2026 — AI agents, generative AI apps, headless commerce, telehealth, fintech, and modern data platforms."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Trending Solutions",
          description: "Trending solution patterns Waplia is building in 2026.",
        }}
      />

      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            What we're building right now
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Trending solutions for 2026.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The product patterns our teams ship most often this year. Each one is a battle-tested
            shape — not a buzzword — that maps to a real engagement model.
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingSolutions.map((s, i) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group bg-card hover:bg-accent/40 border border-border rounded-2xl p-6 transition-all hover:shadow-lg flex flex-col"
              >
                <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center mb-6`}>
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{s.name}</h3>
                <p className="text-sm font-medium text-muted-foreground mb-3">{s.tagline}</p>
                <p className="text-sm text-muted-foreground mb-6 flex-1">{s.description}</p>
                <Link
                  href={`/services/${s.relatedService}`}
                  className="text-sm font-medium text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Explore the practice <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card border-t">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Have a different shape in mind?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Tell us what you're building. We'll match you with the right team within 24 hours.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-12 px-8">
              Talk to an architect <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
