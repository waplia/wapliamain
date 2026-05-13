import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Mail, Phone, MapPin } from "lucide-react";
import { offices } from "@/data/offices";

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("success");
    setTimeout(() => setFormState("idle"), 5000);
  };

  return (
    <Layout>
      <SEO 
        title="Contact Us - Waplia Digital Solutions"
        description="Get in touch with Waplia to discuss your software engineering needs."
      />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24 border-b bg-card">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Let's build something.</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Whether you need a full product team or specific engineering expertise, we're ready to help.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            
            {/* Form */}
            <div className="bg-card p-8 md:p-12 rounded-3xl border shadow-sm h-fit">
              <h2 className="text-2xl font-bold mb-8">Send us a message</h2>
              
              {formState === "success" ? (
                <div className="py-16 text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-muted-foreground">Thank you for reaching out. A solutions architect will be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="text-sm font-medium">Name</label>
                      <input id="contact-name" name="name" required type="text" className="w-full h-12 rounded-lg border bg-background px-4 focus:ring-2 focus:ring-primary outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="text-sm font-medium">Email</label>
                      <input id="contact-email" name="email" required type="email" className="w-full h-12 rounded-lg border bg-background px-4 focus:ring-2 focus:ring-primary outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-company" className="text-sm font-medium">Company</label>
                    <input id="contact-company" name="company" required type="text" className="w-full h-12 rounded-lg border bg-background px-4 focus:ring-2 focus:ring-primary outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-service" className="text-sm font-medium">Service of Interest</label>
                    <select id="contact-service" name="service" className="w-full h-12 rounded-lg border bg-background px-4 focus:ring-2 focus:ring-primary outline-none transition-all">
                      <option>Software Product Development</option>
                      <option>Mobile App Development</option>
                      <option>AI / Machine Learning</option>
                      <option>Cloud Services</option>
                      <option>Hire Dedicated Team</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="text-sm font-medium">Project Details</label>
                    <textarea id="contact-message" name="message" required rows={5} className="w-full rounded-lg border bg-background p-4 focus:ring-2 focus:ring-primary outline-none transition-all resize-none"></textarea>
                  </div>
                  <Button size="lg" className="w-full h-14 text-base font-semibold">Send Message</Button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium mb-1">Email Us</div>
                      <a href="mailto:hello@waplia.com" className="text-muted-foreground hover:text-primary transition-colors">hello@waplia.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium mb-1">Call Us</div>
                      <a href="tel:+18005550199" className="text-muted-foreground hover:text-primary transition-colors">+1 (800) 555-0199</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-12 border-t">
                <h3 className="text-2xl font-bold mb-6">Our Offices</h3>
                <div className="space-y-8">
                  {offices.map(office => (
                    <div key={office.id} className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 text-muted-foreground mt-1 shrink-0" />
                      <div>
                        <div className="font-bold text-lg mb-1">{office.city}, {office.country}</div>
                        <div className="text-muted-foreground">
                          {office.addressLine1}<br/>
                          {office.addressLine2}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
