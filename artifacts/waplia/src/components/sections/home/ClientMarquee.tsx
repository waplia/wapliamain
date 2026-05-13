import { clientLogos } from "@/data/clientLogos";

export function ClientMarquee() {
  return (
    <section className="py-12 border-b border-t bg-card/50 overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <p className="text-sm font-medium text-muted-foreground text-center uppercase tracking-widest">
          Trusted by innovative companies worldwide
        </p>
      </div>
      <div className="relative w-full overflow-hidden">
        <div
          className="flex w-max gap-16 md:gap-24 animate-marquee opacity-60 hover:opacity-100 transition-opacity duration-300"
          aria-hidden="false"
        >
          {[...clientLogos, ...clientLogos].map((logo, i) => (
            <div key={i} className="flex items-center gap-3 shrink-0">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current text-foreground">
                <path d={logo.svgPath} />
              </svg>
              <span className="font-bold text-2xl tracking-tighter whitespace-nowrap">{logo.name}</span>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-card/90 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-card/90 to-transparent" />
      </div>
    </section>
  );
}
