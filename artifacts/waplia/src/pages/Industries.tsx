import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { industries } from "@/data/industries";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function Industries() {
  return (
    <Layout>
      <SEO 
        title="Industries We Serve"
        description="Waplia delivers specialized software engineering solutions for Healthcare, FinTech, eCommerce, Logistics, and more."
      />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24 border-b bg-card">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Domain Expertise</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We build software that understands your business context. Our cross-functional teams have deep experience navigating the technical and regulatory requirements of complex industries.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind, i) => (
              <motion.div 
                key={ind.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group p-8 rounded-3xl border bg-card hover:border-primary/50 hover:shadow-lg transition-all flex flex-col h-full"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ind.icon className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3">{ind.name}</h3>
                <p className="text-muted-foreground mb-8 flex-1">{ind.description}</p>
                
                <div className="space-y-3 pt-6 border-t">
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-foreground mb-4">Key Solutions</h4>
                  {ind.useCases.map((useCase, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-sm text-muted-foreground">{useCase}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold mb-4">Don't see your industry?</h3>
            <p className="text-muted-foreground mb-8">Our core engineering principles apply across all domains. Let's discuss your specific needs.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 text-primary font-medium hover:underline text-lg">
              Start a conversation <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
