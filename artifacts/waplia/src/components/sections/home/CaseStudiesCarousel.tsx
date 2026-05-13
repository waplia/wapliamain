import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";

export function CaseStudiesCarousel() {
  const [i, setI] = useState(0);
  const cs = caseStudies[i];
  const next = () => setI((p) => (p + 1) % caseStudies.length);
  const prev = () => setI((p) => (p - 1 + caseStudies.length) % caseStudies.length);

  return (
    <section className="py-32 bg-card border-b">
      <div className="container mx-auto px-4">
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Work that speaks for itself.</h2>
            <p className="text-xl text-muted-foreground max-w-2xl">Recent products engineered for our partners. Click any card to read the full case study.</p>
          </RevealOnScroll>
          <div className="flex items-center gap-3">
            <button onClick={prev} aria-label="Previous case study" className="w-12 h-12 rounded-full border bg-background hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button onClick={next} aria-label="Next case study" className="w-12 h-12 rounded-full border bg-background hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border bg-background min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={cs.slug}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="grid lg:grid-cols-2 gap-0"
            >
              <Link href={`/portfolio/${cs.slug}`} className="group aspect-[4/3] lg:aspect-auto relative overflow-hidden block">
                <div className={`absolute inset-0 bg-gradient-to-br ${cs.accent} mix-blend-multiply z-10`} />
                <img src={cs.coverImageUrl} alt={cs.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10" />
              </Link>
              <div className="p-10 md:p-14 flex flex-col justify-center">
                <div className="text-sm font-bold text-primary uppercase tracking-wider mb-4">{cs.industry} · {cs.service}</div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">
                  <Link href={`/portfolio/${cs.slug}`} className="hover:text-primary transition-colors">{cs.title}</Link>
                </h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{cs.summary}</p>
                <div className="flex items-baseline gap-4 mb-10">
                  <div className="text-5xl md:text-6xl font-bold text-primary">{cs.metrics[0].value}</div>
                  <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider max-w-[160px]">{cs.metrics[0].label}</div>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <Link href={`/portfolio/${cs.slug}`} className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:gap-3 transition-all">
                    Read case study <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Case study {i + 1} of {caseStudies.length}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-3 mt-10">
          {caseStudies.map((c, idx) => (
            <button
              key={c.slug}
              aria-label={`Go to case study ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-2 rounded-full transition-all ${idx === i ? "w-12 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"}`}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/portfolio" className="inline-flex items-center gap-2 px-6 h-12 rounded-full border bg-background font-bold text-sm hover:border-primary/50 hover:text-primary transition-all">
            See the full portfolio <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
