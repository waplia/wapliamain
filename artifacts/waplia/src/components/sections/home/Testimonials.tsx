import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { testimonials } from "@/data/testimonials";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-32 bg-card border-y">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Don't just take our word for it.</h2>
            <p className="text-xl text-muted-foreground">Hear from the engineering leaders and founders who partner with Waplia.</p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={t.id} delay={i * 0.1} className="flex">
              <div className="glass p-8 rounded-3xl flex flex-col h-full w-full">
                <Quote className="w-10 h-10 text-primary/20 mb-6" />
                <p className="text-foreground text-lg leading-relaxed mb-8 flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary shrink-0">
                    {t.avatarInitial}
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.role}, {t.company}</div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
