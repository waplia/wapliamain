import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { useState } from "react";
import { CheckCircle2, Mail, Phone, Building, Globe2 } from "lucide-react";
import { offices } from "@/data/offices";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImg from "@/assets/images/contact-hero.webp";

const CONTACT_FAQS = [
  { q: "How quickly will you respond?", a: "All inquiries get a reply from a human within one business day, usually within 4 hours during US/EU working hours." },
  { q: "Do you sign NDAs before initial calls?", a: "Yes. We will sign your NDA, or send ours, before discussing any sensitive product or commercial details." },
  { q: "What happens after I submit the form?", a: "A solutions architect reviews your request, schedules a 30-minute discovery call, and follows up with a tailored proposal within 5 business days." },
  { q: "What's the smallest engagement you take?", a: "Discovery sprints start around $15k and run 2-4 weeks. Build engagements typically start around $40k." },
  { q: "Can you work with our existing team?", a: "Absolutely. We embed senior engineers into your stack, repos, and rituals — or we run as a fully independent squad. You choose the model." },
];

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
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Contact", item: "https://waplia.com/contact" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Waplia",
            url: "https://waplia.com/contact",
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: CONTACT_FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      <section className="relative min-h-[60vh] flex items-center pt-32 pb-24 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Global connections" loading="lazy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] z-10" />
          <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-primary/25 blur-[140px] rounded-full z-10" />
          <div className="absolute -bottom-40 left-0 w-[600px] h-[600px] bg-purple-500/20 blur-[140px] rounded-full z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-10" />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 max-w-4xl text-center">
          <RevealOnScroll>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Let's build something.</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Whether you need a full product team or specific engineering expertise, we're ready to help scale your vision.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-32 bg-background border-y relative">
        <div className="absolute top-1/2 left-0 w-full h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 max-w-7xl mx-auto">
            
            {/* Form */}
            <div className="lg:col-span-7">
              <RevealOnScroll>
                <div className="bg-card p-10 md:p-16 rounded-[3rem] border shadow-2xl shadow-black/5 h-fit">
                  <h2 className="text-3xl md:text-4xl font-bold mb-10">Send us a message</h2>
                  
                  {formState === "success" ? (
                    <div className="py-24 text-center animate-in fade-in zoom-in duration-500">
                      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle2 className="w-12 h-12 text-primary" />
                      </div>
                      <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                      <p className="text-xl text-muted-foreground max-w-md mx-auto">Thank you for reaching out. A solutions architect will be in touch within 24 hours.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label htmlFor="contact-name" className="text-sm font-bold uppercase tracking-wider">Name</label>
                          <input id="contact-name" name="name" required type="text" className="w-full h-14 rounded-xl border bg-background px-5 focus:ring-2 focus:ring-primary outline-none transition-all text-lg" />
                        </div>
                        <div className="space-y-3">
                          <label htmlFor="contact-email" className="text-sm font-bold uppercase tracking-wider">Work Email</label>
                          <input id="contact-email" name="email" required type="email" className="w-full h-14 rounded-xl border bg-background px-5 focus:ring-2 focus:ring-primary outline-none transition-all text-lg" />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label htmlFor="contact-company" className="text-sm font-bold uppercase tracking-wider">Company</label>
                        <input id="contact-company" name="company" required type="text" className="w-full h-14 rounded-xl border bg-background px-5 focus:ring-2 focus:ring-primary outline-none transition-all text-lg" />
                      </div>
                      <div className="space-y-3">
                        <label htmlFor="contact-service" className="text-sm font-bold uppercase tracking-wider">Service of Interest</label>
                        <select id="contact-service" name="service" className="w-full h-14 rounded-xl border bg-background px-5 focus:ring-2 focus:ring-primary outline-none transition-all text-lg appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1em] bg-[right_1.25rem_center] bg-no-repeat">
                          <option>Software Product Development</option>
                          <option>Mobile App Development</option>
                          <option>AI / Machine Learning</option>
                          <option>Cloud Services</option>
                          <option>Hire Dedicated Team</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="space-y-3">
                        <label htmlFor="contact-message" className="text-sm font-bold uppercase tracking-wider">Project Details</label>
                        <textarea id="contact-message" name="message" required rows={6} className="w-full rounded-xl border bg-background p-5 focus:ring-2 focus:ring-primary outline-none transition-all resize-none text-lg"></textarea>
                      </div>
                      <MagneticButton size="lg" className="w-full h-16 text-lg font-bold">Send Message</MagneticButton>
                    </form>
                  )}
                </div>
              </RevealOnScroll>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-16">
              <RevealOnScroll delay={0.2}>
                <div>
                  <h3 className="text-3xl font-bold mb-10">Direct Contact</h3>
                  <div className="space-y-8">
                    <div className="flex items-start gap-6 group">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                        <Mail className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <div className="font-bold text-xl mb-2">Email Us</div>
                        <a href="mailto:hello@waplia.com" className="text-muted-foreground hover:text-primary transition-colors text-lg">hello@waplia.com</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-6 group">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                        <Phone className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <div className="font-bold text-xl mb-2">Call Us</div>
                        <a href="tel:+18005550199" className="text-muted-foreground hover:text-primary transition-colors text-lg">+1 (800) 555-0199</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-6 group">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                        <Building className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <div className="font-bold text-xl mb-2">Headquarters</div>
                        <div className="text-muted-foreground text-lg">San Francisco, CA<br/>100 Market St, Suite 300</div>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={0.3}>
                <div className="pt-16 border-t">
                  <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
                    <Globe2 className="w-8 h-8 text-primary" /> Global Offices
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-8">
                    {offices.filter(o => o.id !== 'usa').map(office => (
                      <div key={office.id}>
                        <div className="font-bold text-xl mb-1">{office.city}</div>
                        <div className="text-muted-foreground font-medium mb-3">{office.country}</div>
                        <div className="text-muted-foreground">
                          {office.addressLine1}<br/>
                          {office.addressLine2}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            </div>

          </div>
        </div>
      </section>

      <section className="py-32 border-t">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <RevealOnScroll>
              <Globe2 className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Five studios. One team.</h2>
              <p className="text-xl text-muted-foreground">Drop a pin on any of our offices — every studio is staffed with engineers, designers, and a partner-level architect.</p>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.1}>
            <div className="relative aspect-[16/8] rounded-[2rem] border bg-card overflow-hidden">
              <svg viewBox="0 0 1600 800" className="absolute inset-0 w-full h-full text-muted-foreground/15" fill="currentColor" aria-hidden="true">
                <rect width="1600" height="800" fill="transparent" />
                {Array.from({ length: 60 }).map((_, r) => (
                  Array.from({ length: 120 }).map((_, c) => {
                    const x = c * 13 + 8;
                    const y = r * 13 + 8;
                    const inLand = (
                      (x > 180 && x < 480 && y > 140 && y < 380) ||
                      (x > 520 && x < 760 && y > 120 && y < 340) ||
                      (x > 800 && x < 1180 && y > 140 && y < 360) ||
                      (x > 360 && x < 560 && y > 420 && y < 600) ||
                      (x > 1100 && x < 1320 && y > 380 && y < 600) ||
                      (x > 1240 && x < 1380 && y > 540 && y < 700)
                    );
                    return inLand ? <circle key={`${r}-${c}`} cx={x} cy={y} r="2.4" /> : null;
                  })
                ))}
              </svg>
              {[
                { x: "22%", y: "38%", label: "New York" },
                { x: "47%", y: "33%", label: "London" },
                { x: "60%", y: "44%", label: "Dubai" },
                { x: "70%", y: "50%", label: "Bengaluru" },
                { x: "82%", y: "62%", label: "Singapore" },
              ].map((p) => (
                <div key={p.label} className="absolute -translate-x-1/2 -translate-y-1/2 group" style={{ left: p.x, top: p.y }}>
                  <span className="absolute inset-0 w-5 h-5 rounded-full bg-primary/40 animate-ping" />
                  <span className="relative block w-5 h-5 rounded-full bg-primary border-4 border-background shadow-xl" />
                  <div className="absolute left-1/2 -translate-x-1/2 top-7 px-3 py-1 rounded-full bg-background border text-xs font-bold whitespace-nowrap shadow-lg opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-transform">{p.label}</div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-32 bg-card border-t">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Before you ask</h2>
              <p className="text-xl text-muted-foreground">Quick answers to what new clients ask us most when they reach out.</p>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.1}>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {CONTACT_FAQS.map((f, i) => (
                <AccordionItem key={i} value={`cf-${i}`} className="border bg-background rounded-2xl px-6">
                  <AccordionTrigger className="text-left text-lg font-bold hover:no-underline py-6">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </RevealOnScroll>
        </div>
      </section>
    </Layout>
  );
}
