import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { services } from "@/data/services";
import { clientLogos } from "@/data/clientLogos";
import { industries } from "@/data/industries";
import { stats } from "@/data/stats";
import { blogPosts } from "@/data/blogPosts";
import heroImg from "@/assets/images/home-hero.png";

export default function Home() {
  return (
    <Layout>
      <SEO 
        title="World-Class Software Engineering"
        description="Waplia Digital Solutions builds mobile apps, AI solutions, custom software, and scalable web platforms for ambitious startups and enterprises."
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] z-10" />
          <img src={heroImg} alt="Abstract technology" className="w-full h-full object-cover" />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Global Engineering Studio
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
                We engineer digital <br className="hidden md:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">products that scale.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                From high-performance mobile apps to complex AI-driven cloud platforms. We partner with visionaries to build software that defines industries.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/contact">
                  <Button size="lg" className="h-12 px-8 text-base">
                    Start a Project
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm">
                    Explore Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Client Marquee */}
      <section className="py-12 border-b border-t bg-card/50 overflow-hidden">
        <div className="container mx-auto px-4 mb-8">
          <p className="text-sm font-medium text-muted-foreground text-center uppercase tracking-widest">
            Trusted by innovative companies worldwide
          </p>
        </div>
        <div className="relative w-full overflow-hidden">
          <div
            className="flex w-max gap-16 md:gap-24 animate-marquee opacity-60"
            aria-hidden="false"
          >
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <div key={i} className="flex items-center gap-2 shrink-0">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-foreground">
                  <path d={logo.svgPath} />
                </svg>
                <span className="font-bold text-xl tracking-tighter whitespace-nowrap">{logo.name}</span>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-card/80 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-card/80 to-transparent" />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 md:flex justify-between items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Expertise across the entire stack.</h2>
              <p className="text-lg text-muted-foreground">We provide end-to-end engineering capabilities, from strategy and design to scalable backend architecture.</p>
            </div>
            <Link href="/services" className="hidden md:flex items-center gap-2 text-primary font-medium hover:underline mt-6 md:mt-0">
              View all capabilities <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group block h-full bg-card hover:bg-accent/50 border border-border rounded-2xl p-6 transition-all hover:shadow-lg cursor-pointer"
                >
                  <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-3">{service.description}</p>
                  
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground mt-auto">
                    Learn more <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-primary" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
          <Link href="/services" className="md:hidden flex items-center justify-center gap-2 text-primary font-medium hover:underline mt-10">
            View all capabilities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Stats / Global Presence */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            <div>
              <div className="text-4xl md:text-6xl font-bold mb-2">{stats.countries}</div>
              <div className="text-primary-foreground/80 font-medium">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl md:text-6xl font-bold mb-2">{stats.projects}</div>
              <div className="text-primary-foreground/80 font-medium">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl md:text-6xl font-bold mb-2">{stats.engineers}</div>
              <div className="text-primary-foreground/80 font-medium">Expert Engineers</div>
            </div>
            <div>
              <div className="text-4xl md:text-6xl font-bold mb-2">{stats.experience}</div>
              <div className="text-primary-foreground/80 font-medium">Industry Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Marquee */}
      <section className="py-32 bg-card overflow-hidden">
        <div className="container mx-auto px-4 mb-16 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Built for complex domains.</h2>
          <p className="text-lg text-muted-foreground">We understand the specific regulatory, technical, and market challenges of your industry.</p>
        </div>
        
        <div className="flex gap-4 px-4 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
          {industries.map((ind) => (
            <div key={ind.slug} className="snap-start shrink-0 w-72 md:w-80 p-6 rounded-2xl border bg-background flex flex-col gap-4">
              <ind.icon className="w-8 h-8 text-primary" />
              <h4 className="font-bold text-lg">{ind.name}</h4>
              <p className="text-sm text-muted-foreground line-clamp-3">{ind.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/industries">
            <Button variant="outline">View All Industries</Button>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-background border-t border-border">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">Ready to build something great?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Let's discuss your product vision and how our engineering teams can bring it to life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="h-14 px-8 text-lg w-full sm:w-auto">
                Contact Sales
              </Button>
            </Link>
            <Link href="/hire-developers">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg w-full sm:w-auto">
                Hire Dedicated Team
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </Layout>
  );
}
