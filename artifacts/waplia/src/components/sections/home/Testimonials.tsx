import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;

  const go = useCallback((dir: 1 | -1) => {
    setIndex((i) => (i + dir + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 6500);
    return () => clearInterval(id);
  }, [paused, total]);

  const t = testimonials[index];

  return (
    <section className="py-32 bg-card border-y" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Don't just take our word for it.</h2>
            <p className="text-xl text-muted-foreground">Hear from the engineering leaders and founders who partner with Waplia.</p>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={0.1}>
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="overflow-hidden rounded-[2.5rem] border bg-background min-h-[340px] md:min-h-[300px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={t.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="p-10 md:p-16 w-full"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}`}
                >
                  <Quote className="w-12 h-12 text-primary/30 mb-6" />
                  <blockquote className="text-2xl md:text-3xl font-medium text-foreground leading-relaxed mb-10">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-lg shrink-0">
                      {t.avatarInitial}
                    </div>
                    <div>
                      <div className="font-bold text-lg text-foreground">{t.name}</div>
                      <div className="text-sm text-muted-foreground">{t.role}, {t.company}</div>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2" role="tablist" aria-label="Select testimonial">
                {testimonials.map((tt, i) => (
                  <button
                    key={tt.id}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show testimonial from ${tt.name}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all ${i === index ? "w-10 bg-primary" : "w-2 bg-border hover:bg-muted-foreground/40"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className="w-12 h-12 rounded-full border bg-background hover:border-primary/60 hover:text-primary transition-colors flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className="w-12 h-12 rounded-full border bg-background hover:border-primary/60 hover:text-primary transition-colors flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
