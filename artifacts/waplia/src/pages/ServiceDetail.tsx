import { useEffect } from "react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { services } from "@/data/services";
import { Link, useParams, useLocation } from "wouter";
import { ArrowRight, CheckCircle2, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServiceDetail() {
  const { slug } = useParams();
  const [, setLocation] = useLocation();

  const service = services.find((s) => s.slug === slug);

  useEffect(() => {
    if (!service) {
      setLocation("/services");
    }
  }, [service, setLocation]);

  if (!service) {
    return null;
  }

  return (
    <Layout>
      <SEO 
        title={`${service.name} Services`}
        description={service.description}
      />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24 border-b bg-card overflow-hidden relative">
        <div className={`absolute top-0 right-0 w-1/2 h-full ${service.color} opacity-5 blur-3xl rounded-full transform translate-x-1/2 -translate-y-1/2`} />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <Link href="/services" className="text-sm font-medium text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-2">
              &larr; All Services
            </Link>
            <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-8`}>
              <service.icon className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{service.name}</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-10">
              {service.tagline} {service.description}
            </p>
            <div className="flex gap-4">
              <Link href="/contact">
                <Button size="lg" className="h-14 px-8 text-base">Get a Quote</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-bold mb-8">What we offer</h2>
              <div className="grid sm:grid-cols-2 gap-4 mb-16">
                {service.subServices.map((sub, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl border bg-card/50">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span className="font-medium text-foreground">{sub}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold mb-8">Our Process</h2>
              <div className="space-y-6">
                {service.processSteps.map((step, i) => (
                  <div key={i} className="flex gap-6 p-6 rounded-2xl border bg-card">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0 font-bold text-lg">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <div className="p-8 rounded-3xl bg-card border shadow-sm">
                <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-primary" /> Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1.5 rounded-full bg-muted text-sm font-medium text-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`p-8 rounded-3xl ${service.color.replace('text-', 'bg-').replace('/10', '/5')} border shadow-sm`}>
                <h3 className="font-bold text-xl mb-4 text-foreground">Ready to start?</h3>
                <p className="text-muted-foreground mb-6">
                  Our engineers are ready to build your next big product.
                </p>
                <Link href="/hire-developers">
                  <Button className="w-full">Hire Dedicated Team</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
