import { Link, useParams } from "wouter";
import { ArrowRight, ArrowLeft, CheckCircle2, Calendar, Users, MapPin, Layers, Quote } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { caseStudies } from "@/data/caseStudies";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { Button } from "@/components/ui/button";

export default function PortfolioDetail() {
  const { slug } = useParams();
  const cs = caseStudies.find((c) => c.slug === slug);

  if (!cs) {
    return (
      <Layout>
        <SEO title="Case study not found" description="The case study you were looking for could not be located." />
        <section className="min-h-[60vh] flex items-center justify-center bg-background pt-32 pb-24">
          <div className="container mx-auto px-4 max-w-xl text-center">
            <div className="text-7xl mb-6">404</div>
            <h1 className="text-4xl font-bold mb-4">Case study not found</h1>
            <p className="text-muted-foreground text-lg mb-10">
              That case study has either moved or was never published. Have a look at the rest of our work instead.
            </p>
            <Link href="/portfolio">
              <Button size="lg" className="h-14 px-8 text-lg">
                Back to portfolio
              </Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const idx = caseStudies.findIndex((c) => c.slug === cs.slug);
  const nextCase = caseStudies[(idx + 1) % caseStudies.length];
  const prevCase = caseStudies[(idx - 1 + caseStudies.length) % caseStudies.length];
  const others = caseStudies.filter((c) => c.slug !== cs.slug).slice(0, 3);

  return (
    <Layout>
      <SEO
        title={`${cs.title} — Case Study`}
        description={cs.summary}
        image={cs.coverImageUrl}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://waplia.com/portfolio" },
              { "@type": "ListItem", position: 3, name: cs.title, item: `https://waplia.com/portfolio/${cs.slug}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: cs.title,
            about: cs.industry,
            description: cs.summary,
            datePublished: `${cs.year}-01-01`,
            creator: { "@type": "Organization", name: "Waplia Digital Solutions" },
            url: `https://waplia.com/portfolio/${cs.slug}`,
          },
        ]}
      />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-background">
        <div className={`absolute inset-0 bg-gradient-to-br ${cs.accent} opacity-60`} />
        <div className="container relative z-10 mx-auto px-4 max-w-5xl">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4" /> All Work
          </Link>
          <RevealOnScroll>
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-full bg-background/90 backdrop-blur border text-xs font-bold uppercase tracking-wider">{cs.industry}</span>
              <span className="px-3 py-1.5 rounded-full bg-background/90 backdrop-blur border text-xs font-bold uppercase tracking-wider">{cs.service}</span>
              <span className="px-3 py-1.5 rounded-full bg-background/90 backdrop-blur border text-xs font-bold uppercase tracking-wider">{cs.year}</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.05]">{cs.title}</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl">{cs.summary}</p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-12 bg-card border-y">
        <div className="container mx-auto px-4 max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <Users className="w-5 h-5 text-primary mt-1 shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Client</div>
              <div className="font-bold text-foreground">{cs.client}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Region</div>
              <div className="font-bold text-foreground">{cs.region}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-primary mt-1 shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Duration</div>
              <div className="font-bold text-foreground">{cs.duration}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Layers className="w-5 h-5 text-primary mt-1 shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Team</div>
              <div className="font-bold text-foreground">{cs.teamSize}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="rounded-[2.5rem] overflow-hidden border bg-card mb-20">
            <img src={cs.coverImageUrl} alt={cs.title} className="w-full aspect-[16/9] object-cover" loading="lazy" />
          </div>

          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 space-y-16">
              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">The challenge</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{cs.challenge}</p>
              </RevealOnScroll>

              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our approach</h2>
                <ul className="space-y-4">
                  {cs.approach.map((step) => (
                    <li key={step} className="flex items-start gap-4 p-5 rounded-2xl border bg-card">
                      <CheckCircle2 className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                      <span className="text-foreground text-base leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>

              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">The outcome</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-10">{cs.outcome}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {cs.metrics.map((m) => (
                    <div key={m.label} className="p-6 rounded-2xl border bg-card text-center">
                      <div className="text-3xl md:text-4xl font-bold text-primary tracking-tight mb-1">{m.value}</div>
                      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{m.label}</div>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>

              <RevealOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Inside the build</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {cs.gallery.map((src, i) => (
                    <div
                      key={src}
                      className={`rounded-2xl overflow-hidden border bg-card ${i === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}
                    >
                      <img src={src} alt={`${cs.title} screenshot ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </RevealOnScroll>

              <RevealOnScroll>
                <figure className={`relative p-10 md:p-14 rounded-[2.5rem] border bg-gradient-to-br ${cs.accent} overflow-hidden`}>
                  <Quote className="absolute top-8 right-8 w-16 h-16 text-foreground/10" aria-hidden="true" />
                  <blockquote className="text-2xl md:text-3xl font-bold leading-snug tracking-tight mb-6 relative z-10">
                    &ldquo;{cs.testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="text-sm font-bold uppercase tracking-wider text-muted-foreground relative z-10">
                    <span className="text-foreground">{cs.testimonial.author}</span>
                    <span className="mx-2">·</span>
                    {cs.testimonial.role}
                  </figcaption>
                </figure>
              </RevealOnScroll>
            </div>

            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-32 h-fit">
              <div className="p-8 rounded-[2rem] border bg-card">
                <h3 className="font-bold text-lg mb-4 uppercase tracking-wider text-muted-foreground text-xs">Tech stack</h3>
                <div className="flex flex-wrap gap-2">
                  {cs.techStack.map((t) => (
                    <span key={t} className="px-3 py-1.5 rounded-lg bg-muted text-sm font-bold">{t}</span>
                  ))}
                </div>
              </div>
              <div className="p-8 rounded-[2rem] bg-primary text-primary-foreground">
                <h3 className="font-bold text-2xl mb-3">Building something similar?</h3>
                <p className="text-primary-foreground/90 mb-6">Let's talk about the engineering behind your next product.</p>
                <Link href="/contact">
                  <Button variant="secondary" className="w-full h-12 font-bold">Start a conversation</Button>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background border-t">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href={`/portfolio/${prevCase.slug}`}
              className="group p-8 rounded-[2rem] border bg-card hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300 flex flex-col"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 inline-flex items-center gap-2">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous project
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">{prevCase.industry}</div>
              <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{prevCase.title}</h3>
            </Link>
            <Link
              href={`/portfolio/${nextCase.slug}`}
              className="group p-8 rounded-[2rem] border bg-card hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300 flex flex-col md:text-right md:items-end"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 inline-flex items-center gap-2">
                Next project <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">{nextCase.industry}</div>
              <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{nextCase.title}</h3>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card border-t">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">More of our work</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/portfolio/${o.slug}`}
                className="group block rounded-3xl overflow-hidden border bg-background hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300"
              >
                <div className="aspect-[16/10] relative overflow-hidden">
                  <img src={o.coverImageUrl} alt={o.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">{o.industry}</div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{o.title}</h3>
                  <div className="text-sm font-bold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read case study <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
