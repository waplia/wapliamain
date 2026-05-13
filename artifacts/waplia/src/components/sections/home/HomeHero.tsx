import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { Counter } from "@/components/primitives/Counter";
import { stats } from "@/data/stats";
import heroImg from "@/assets/images/home-hero.webp";
import { CustomCursor } from "@/components/primitives/CustomCursor";

export function HomeHero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-24 pb-32 overflow-hidden bg-background">
      <CustomCursor />
      <img
        src={heroImg}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-30 dark:opacity-20"
      />
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 z-[1] opacity-40 dark:opacity-20 animate-gradient-shift"
           style={{ backgroundImage: "var(--accent-gradient)" }}></div>
      <div className="absolute inset-0 bg-background/80 backdrop-blur-[60px] z-10" />
      
      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <RevealOnScroll y={20} duration={0.8}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Global Engineering Studio
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-8 leading-[1.05]">
              We engineer digital <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">products that scale.</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              From high-performance mobile apps to complex AI-driven cloud platforms. We partner with visionaries to build software that defines industries.
            </p>
            
            <div data-cursor="hero-cta" className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/contact">
                <MagneticButton size="lg" className="h-14 px-8 text-lg w-full sm:w-auto shadow-xl shadow-primary/20">
                  Start a Project
                  <ArrowRight className="ml-2 w-5 h-5" />
                </MagneticButton>
              </Link>
              <Link href="/services">
                <MagneticButton size="lg" variant="outline" className="h-14 px-8 text-lg w-full sm:w-auto glass hover:bg-white/20 dark:hover:bg-black/40">
                  Explore Services
                </MagneticButton>
              </Link>
            </div>
          </RevealOnScroll>
        </div>
        
        {/* Floating stat chips */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4">
          <RevealOnScroll delay={0.2} y={30} className="glass p-6 rounded-2xl text-center flex flex-col justify-center animate-float" style={{ animationDelay: "0s" }}>
            <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
              <Counter value={stats.projects} />
            </div>
            <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Projects Shipped</div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.3} y={30} className="glass p-6 rounded-2xl text-center flex flex-col justify-center animate-float" style={{ animationDelay: "1s" }}>
            <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
              <Counter value={stats.countries} />
            </div>
            <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Global Reach</div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.4} y={30} className="glass p-6 rounded-2xl text-center flex flex-col justify-center animate-float" style={{ animationDelay: "2s" }}>
            <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
              <Counter value={stats.engineers} />
            </div>
            <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Elite Engineers</div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.5} y={30} className="glass p-6 rounded-2xl text-center flex flex-col justify-center animate-float" style={{ animationDelay: "0.5s" }}>
            <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
              <Counter value={stats.experience} />
            </div>
            <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Experience</div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
