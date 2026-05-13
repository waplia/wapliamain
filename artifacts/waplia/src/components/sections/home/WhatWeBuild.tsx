import { useState } from "react";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { asset } from "@/lib/assets";
import { Smartphone, MonitorSmartphone, Brain, Cloud, ShoppingCart, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { id: "mobile", label: "Mobile Apps", icon: Smartphone, image: "mobile-app-development.webp" },
  { id: "web", label: "Web Platforms", icon: MonitorSmartphone, image: "full-stack-development.webp" },
  { id: "ai", label: "AI Solutions", icon: Brain, image: "ai-development.webp" },
  { id: "cloud", label: "Cloud Arch", icon: Cloud, image: "cloud-services.webp" },
  { id: "commerce", label: "eCommerce", icon: ShoppingCart, image: "ecommerce-development.webp" },
  { id: "devops", label: "DevOps", icon: Activity, image: "software-product-development.webp" }
];

export function WhatWeBuild() {
  const [activeTab, setActiveTab] = useState(categories[0].id);

  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">What we build.</h2>
            <p className="text-xl text-muted-foreground">Purpose-built solutions for complex technical domains.</p>
          </RevealOnScroll>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                    : "bg-card border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                <cat.icon className="w-5 h-5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-3xl overflow-hidden border bg-card/50">
          <AnimatePresence mode="wait">
            {categories.map((cat) => (
              cat.id === activeTab && (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <img
                    src={asset(cat.image)}
                    alt={cat.label}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                    <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{cat.label}</h3>
                    <div className="h-1 w-24 bg-primary rounded-full" />
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
