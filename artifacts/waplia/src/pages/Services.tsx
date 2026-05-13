import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { services } from "@/data/services";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  return (
    <Layout>
      <SEO 
        title="Our Services - Software Engineering"
        description="Comprehensive software engineering services including Mobile App Development, AI/ML, Custom Software, Cloud, and Cybersecurity."
      />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24 border-b bg-card/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Engineering Excellence</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            End-to-end digital transformation capabilities. We assemble elite teams of engineers, designers, and strategists to solve your hardest technical challenges.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {services.map((service, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                key={service.slug} 
                className="group border rounded-3xl p-8 md:p-12 bg-card shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex flex-col h-full">
                  <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-8`}>
                    <service.icon className="w-8 h-8" />
                  </div>
                  
                  <h2 className="text-3xl font-bold mb-4">{service.name}</h2>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-10 flex-1">
                    {service.featuresList.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 border-t mt-auto">
                    <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all">
                      Explore {service.name} <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground text-center">
         <div className="container max-w-3xl mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Not sure which stack is right?</h2>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-10">Our solutions architects can help you define the technical roadmap for your product.</p>
            <Link href="/contact" className="inline-block bg-background text-foreground font-semibold px-8 py-4 rounded-lg hover:bg-background/90 transition-colors">
              Schedule a Consultation
            </Link>
         </div>
      </section>
    </Layout>
  );
}
