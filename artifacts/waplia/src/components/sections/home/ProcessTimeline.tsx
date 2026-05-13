import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { num: "01", title: "Discovery & Architecture", desc: "We align on business goals, map user journeys, and define a scalable, future-proof technical architecture." },
  { num: "02", title: "UI/UX & Prototyping", desc: "Our designers craft intuitive, high-fidelity prototypes that bring the product vision to life before writing code." },
  { num: "03", title: "Agile Engineering", desc: "Two-week sprints. Transparent communication. Clean, documented, test-driven code shipped continuously." },
  { num: "04", title: "Rigorous QA", desc: "Automated end-to-end testing, manual QA, and security audits ensure enterprise-grade reliability." },
  { num: "05", title: "Deployment & CI/CD", desc: "Zero-downtime deployments using modern DevOps practices and containerized infrastructure." },
  { num: "06", title: "Scale & Optimize", desc: "Post-launch monitoring, performance tuning, and continuous iteration to support growth." },
];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    if (!section || !sticky || !track) return;
    if (typeof window === "undefined") return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (reduce || !desktop) return;

    const ctx = gsap.context(() => {
      const totalShift = track.scrollWidth - sticky.clientWidth;
      if (totalShift <= 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${totalShift + window.innerHeight * 0.5}`,
          scrub: 1,
          pin: sticky,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, { x: -totalShift, ease: "none" });

      const cards = track.querySelectorAll<HTMLElement>("[data-step-card]");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.45, y: 24 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tl,
              start: "left center",
              end: "right center",
              scrub: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-card border-y relative overflow-hidden" aria-label="Our build process">
      <div ref={stickyRef} className="min-h-[80vh] flex flex-col justify-center py-32">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <RevealOnScroll>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Our Process</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight mt-4 mb-6">How we build.</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">A pinned scroll-through of every stage of a Waplia engagement, from intake to scale.</p>
            </RevealOnScroll>
          </div>

          <div className="overflow-x-auto lg:overflow-visible -mx-4 px-4">
            <div ref={trackRef} className="flex gap-6 lg:gap-8 will-change-transform" style={{ width: "max-content" }}>
              {STEPS.map((s) => (
                <article
                  key={s.num}
                  data-step-card
                  className="w-[80vw] sm:w-[420px] lg:w-[460px] shrink-0 rounded-[2.5rem] border bg-background p-10 flex flex-col"
                >
                  <div className="text-7xl font-bold tracking-tight text-primary/15 mb-2">{s.num}</div>
                  <div className="h-px w-12 bg-primary mb-6" />
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">{s.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">{s.desc}</p>
                </article>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-10 lg:hidden">Swipe horizontally to explore each phase.</p>
        </div>
      </div>
    </section>
  );
}
