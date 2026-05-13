import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { ClientMarquee } from "@/components/sections/home/ClientMarquee";
import { WhatWeBuild } from "@/components/sections/home/WhatWeBuild";
import { ServicesBento } from "@/components/sections/home/ServicesBento";
import { IndustriesMarquee } from "@/components/sections/home/IndustriesMarquee";
import { TrendingSnapScroll } from "@/components/sections/home/TrendingSnapScroll";
import { EngagementModels } from "@/components/sections/home/EngagementModels";
import { ProcessTimeline } from "@/components/sections/home/ProcessTimeline";
import { TechStack } from "@/components/sections/home/TechStack";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { AwardsStrip } from "@/components/sections/home/AwardsStrip";
import { Parallax } from "@/components/primitives/Parallax";
import { CaseStudiesCarousel } from "@/components/sections/home/CaseStudiesCarousel";
import { FAQSection } from "@/components/sections/home/FAQSection";
import { faqs } from "@/data/faqs";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { NewsletterForm } from "@/components/primitives/NewsletterForm";
import heroPreload from "@/assets/images/home-hero.webp";

export default function Home() {
  return (
    <Layout>
      <SEO
        title="World-Class Software Engineering"
        description="Waplia Digital Solutions builds mobile apps, AI solutions, custom software, and scalable web platforms for ambitious startups and enterprises."
        preloadImage={heroPreload}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Waplia Digital Solutions",
            url: "https://waplia.com/",
            areaServed: "Worldwide",
            serviceType: ["Software Engineering", "Mobile App Development", "AI Development", "Cloud Architecture"],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          },
        ]}
      />

      <HomeHero />
      <ClientMarquee />
      <WhatWeBuild />
      
      <CaseStudiesCarousel />
      

      <ServicesBento />
      <IndustriesMarquee />
      <TrendingSnapScroll />
      <EngagementModels />
      <ProcessTimeline />
      <TechStack />
      <Testimonials />
      <Parallax offset={40}><AwardsStrip /></Parallax>
      <FAQSection />

      {/* Blog Highlights */}
      <section className="py-32 bg-card border-y">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <RevealOnScroll>
              <h2 className="text-4xl font-bold tracking-tight mb-4">Engineering Insights</h2>
              <p className="text-xl text-muted-foreground">Latest from our technical blog.</p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
              <Link href="/blog" className="hidden md:flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                View all articles <ArrowRight className="w-5 h-5" />
              </Link>
            </RevealOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.slice(0, 3).map((post, i) => (
              <RevealOnScroll key={post.slug} delay={i * 0.1}>
                <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full">
                  <div className="aspect-[16/9] w-full rounded-3xl overflow-hidden bg-muted mb-6 relative">
                    <img src={post.coverImageUrl} alt={post.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-background/90 backdrop-blur-sm px-3 py-1 text-xs font-bold rounded-full border">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground mb-4">
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-2xl mb-3 leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card border-t">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto p-12 md:p-16 rounded-[2.5rem] border bg-background relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="grid md:grid-cols-2 gap-10 items-center relative">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">Engineering Dispatch</div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">One sharp engineering email. Twice a month.</h3>
                <p className="text-muted-foreground text-lg">Architectural deep-dives, AI launch postmortems, and lessons from our active client work — written by the engineers, not marketing.</p>
              </div>
              <div>
                <NewsletterForm inputId="home-newsletter-email" />
                <p className="text-xs text-muted-foreground mt-4">No spam, unsubscribe in one click. Read by 28,000+ engineering leaders.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Massive CTA */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/80 animate-shimmer" style={{ background: "var(--accent-gradient)" }}></div>
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-white/10 blur-[100px] rounded-full"></div>
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          <RevealOnScroll>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white">Ready to build?</h2>
            <p className="text-xl md:text-2xl text-white/80 mb-12">
              Let's discuss your product vision and how our engineering teams can bring it to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="h-16 px-10 text-lg w-full sm:w-auto bg-white text-primary hover:bg-white/90">
                  Contact Sales
                </Button>
              </Link>
              <Link href="/hire-developers">
                <Button size="lg" variant="outline" className="h-16 px-10 text-lg w-full sm:w-auto border-white/30 text-white hover:bg-white/10 glass">
                  Hire Dedicated Team
                </Button>
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </Layout>
  );
}
