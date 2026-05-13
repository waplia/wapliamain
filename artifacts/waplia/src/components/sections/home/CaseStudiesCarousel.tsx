import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { asset } from "@/lib/assets";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";

const CASES = [
  { img: "case-study-1.webp", title: "Global FinTech Platform", tag: "Finance", metric: "$2.1B", metricLabel: "annual transaction volume", blurb: "Re-platformed a multi-currency trading desk onto an event-sourced Node + Kafka core, cutting settlement latency by 71%." },
  { img: "case-study-2.webp", title: "Next-Gen Telehealth EHR", tag: "Healthcare", metric: "1.4M", metricLabel: "patient records migrated", blurb: "HIPAA-aligned EHR built on FHIR APIs with native iOS/Android apps and an AI triage assistant for 38 specialties." },
  { img: "case-study-3.webp", title: "AI Supply Chain Routing", tag: "Logistics", metric: "31%", metricLabel: "fuel cost reduction", blurb: "ML-driven route optimization platform processing 4M shipments/week across 14 countries, integrated with SAP TM." },
  { img: "case-study-1.webp", title: "Enterprise Learning Platform", tag: "EdTech", metric: "850K", metricLabel: "active learners", blurb: "White-label LMS with adaptive learning paths, live cohorts, and SCORM-compatible authoring used by 40+ Fortune 1000 L&D teams." },
  { img: "case-study-2.webp", title: "Connected Retail Cloud", tag: "Retail", metric: "12x", metricLabel: "checkout throughput", blurb: "Headless commerce stack unifying 300+ stores, online, and marketplace channels with real-time inventory across regions." },
];

export function CaseStudiesCarousel() {
  const [i, setI] = useState(0);
  const cs = CASES[i];
  const next = () => setI((p) => (p + 1) % CASES.length);
  const prev = () => setI((p) => (p - 1 + CASES.length) % CASES.length);

  return (
    <section className="py-32 bg-card border-b">
      <div className="container mx-auto px-4">
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Work that speaks for itself.</h2>
            <p className="text-xl text-muted-foreground max-w-2xl">Recent products engineered for our enterprise partners.</p>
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
              key={cs.title}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="grid lg:grid-cols-2 gap-0"
            >
              <div className="aspect-[4/3] lg:aspect-auto relative overflow-hidden">
                <img src={asset(cs.img)} alt={cs.title} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="p-10 md:p-14 flex flex-col justify-center">
                <div className="text-sm font-bold text-primary uppercase tracking-wider mb-4">{cs.tag}</div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{cs.title}</h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{cs.blurb}</p>
                <div className="flex items-baseline gap-4 mb-10">
                  <div className="text-5xl md:text-6xl font-bold text-primary">{cs.metric}</div>
                  <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider max-w-[160px]">{cs.metricLabel}</div>
                </div>
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                  <span>Case study {i + 1} of {CASES.length}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-3 mt-10">
          {CASES.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Go to case study ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-2 rounded-full transition-all ${idx === i ? "w-12 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
