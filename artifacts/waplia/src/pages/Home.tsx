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
import { FAQSection } from "@/components/sections/home/FAQSection";
import { asset } from "@/lib/assets";
import { faqs } from "@/data/faqs";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";

export default function Home() {
  return (
    <Layout>
      <SEO
        title="World-Class Software Engineering"
        description="Waplia Digital Solutions builds mobile apps, AI solutions, custom software, and scalable web platforms for ambitious startups and enterprises."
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
      
      <section className="py-32 bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Work that speaks for itself.</h2>
              <p className="text-xl text-muted-foreground">Recent products engineered for our enterprise partners.</p>
            </RevealOnScroll>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              { img: "case-study-1.webp", title: "Global FinTech Platform", tag: "Finance" },
              { img: "case-study-2.webp", title: "Next-Gen Telehealth EHR", tag: "Healthcare" },
              { img: "case-study-3.webp", title: "AI Supply Chain Routing", tag: "Logistics" }
            ].map((cs, i) => (
              <RevealOnScroll key={i} delay={i * 0.1} className="group cursor-pointer">
                <div className="overflow-hidden rounded-3xl border bg-background mb-4 aspect-[4/3] relative">
                  <img src={asset(cs.img)} alt={cs.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <span className="text-white font-bold flex items-center gap-2">View Case Study <ArrowRight className="w-4 h-4" /></span>
                  </div>
                </div>
                <div className="px-2">
                  <div className="text-sm font-bold text-primary uppercase tracking-wider mb-2">{cs.tag}</div>
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{cs.title}</h3>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <ServicesBento />
      <IndustriesMarquee />
      <TrendingSnapScroll />
      <EngagementModels />
      <ProcessTimeline />
      <TechStack />
      <Testimonials />
      <AwardsStrip />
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
                <Link href="/blog" className="group flex flex-col h-full">
                  <div className="aspect-[16/9] w-full rounded-3xl overflow-hidden bg-muted mb-6 relative">
                    <img src={post.coverImageUrl} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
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
