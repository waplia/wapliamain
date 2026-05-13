import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Shield, Code, Zap, Clock, CheckCircle2, ArrowRight, Check, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import hireImg from "@/assets/images/hire-hero.webp";

const ENGAGEMENT_COMPARISON = [
  { feature: "Best for", hourly: "Spikes & on-demand specialist help", parttime: "Ongoing support, 20 hrs/week", fulltime: "Embedded engineer in your sprints", dedicated: "Long-running cross-functional squads" },
  { feature: "Min commitment", hourly: "10 hours", parttime: "1 month", fulltime: "3 months", dedicated: "3 months" },
  { feature: "Hours per week", hourly: "Flex", parttime: "20 hrs", fulltime: "40 hrs", dedicated: "40+ hrs / engineer" },
  { feature: "Senior architect included", hourly: false, parttime: true, fulltime: true, dedicated: true },
  { feature: "Daily standup with your team", hourly: false, parttime: true, fulltime: true, dedicated: true },
  { feature: "Roadmap ownership", hourly: false, parttime: false, fulltime: false, dedicated: true },
  { feature: "Replace engineer in 5 days", hourly: true, parttime: true, fulltime: true, dedicated: true },
];

const PROCESS = [
  { step: "01", title: "Discovery call", desc: "30-minute intake to understand your product, team rituals, and the gap you need to close." },
  { step: "02", title: "Profile shortlist", desc: "Within 24 hours we share matched senior profiles with relevant project history." },
  { step: "03", title: "Technical interview", desc: "You interview shortlisted engineers. We sit in if helpful, then collect your feedback." },
  { step: "04", title: "Onboarding", desc: "Engineers ramp inside your stack, repos, and rituals — typically productive on day 5." },
  { step: "05", title: "Continuous delivery", desc: "Weekly velocity reviews and a senior architect on every account to unblock the team." },
];

const HIRE_FAQS = [
  { q: "How fast can engineers start?", a: "Most clients have profiles in 24 hours and an engineer onboarded within 5 to 10 business days, depending on role and seniority." },
  { q: "Can we replace an engineer if it's not a fit?", a: "Yes — we backfill within 5 business days at no cost. Our bench depth is designed for exactly this scenario." },
  { q: "Who owns the IP and the code?", a: "You do. Every engagement is governed by a master services agreement that assigns 100% of the IP, code, and outputs to you." },
  { q: "How do you protect our data?", a: "Engineers work from managed devices with full-disk encryption, MFA-everywhere, and SSO. We can sign HIPAA, SOC 2, and bespoke security addenda." },
  { q: "What seniority levels are available?", a: "Mid (4–6 yrs), Senior (7–11 yrs), and Staff/Architect (12+ yrs). Senior is the default — we hire to a high bar so junior labour is not on the menu." },
  { q: "Do you support our timezone?", a: "Yes. We staff for at least 4 hours of overlap with your core hours and can run 8+ hour overlaps when the engagement requires it." },
];
export default function HireDevelopers() {
  const [formState, setFormState] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("success");
    setTimeout(() => setFormState("idle"), 5000);
  };

  return (
    <Layout>
      <SEO
        title="Hire Dedicated Developers & Engineering Teams"
        description="Scale your engineering capacity with Waplia's elite developers. Verified talent, flexible engagement models, and seamless integration."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Hire Developers", item: "https://waplia.com/hire-developers" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Dedicated Software Development Team",
            provider: { "@type": "Organization", name: "Waplia Digital Solutions" },
            areaServed: "Worldwide",
            url: "https://waplia.com/hire-developers",
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HIRE_FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      <section className="relative min-h-[70vh] flex items-center pt-32 pb-24 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <img src={hireImg} alt="Code matrix" loading="lazy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/90 backdrop-blur-[2px] z-10" />
          <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-blue-500/20 blur-[140px] rounded-full z-10" />
          <div className="absolute -bottom-32 right-1/4 w-[700px] h-[700px] bg-primary/20 blur-[140px] rounded-full z-10" />
          <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-background/50 z-10" />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 max-w-5xl text-center">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-bold mb-8 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Elite Engineering Talent
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">Scale your team with <br/>world-class engineers.</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-3xl mx-auto">
              Skip the hiring headache. Integrate verified, senior-level developers directly into your workflow in days, not months.
            </p>
            <MagneticButton size="lg" className="h-16 px-10 text-lg shadow-xl shadow-primary/20" onClick={() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" })}>
              Request Developer Profiles
            </MagneticButton>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-24 bg-card border-y relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <RevealOnScroll delay={0.1}>
              <div className="p-8 rounded-3xl bg-background border hover:shadow-lg transition-all text-center md:text-left h-full flex flex-col">
                <Shield className="w-12 h-12 text-primary mb-6 mx-auto md:mx-0" />
                <h3 className="font-bold text-2xl mb-4">Verified Talent</h3>
                <p className="text-muted-foreground text-lg">Rigorous technical vetting. Only the top 2% of applicants make it to our team.</p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
              <div className="p-8 rounded-3xl bg-background border hover:shadow-lg transition-all text-center md:text-left h-full flex flex-col">
                <Code className="w-12 h-12 text-primary mb-6 mx-auto md:mx-0" />
                <h3 className="font-bold text-2xl mb-4">Your IP, Protected</h3>
                <p className="text-muted-foreground text-lg">Strict NDAs and secure environments. You own 100% of the code produced.</p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.3}>
              <div className="p-8 rounded-3xl bg-background border hover:shadow-lg transition-all text-center md:text-left h-full flex flex-col">
                <Zap className="w-12 h-12 text-primary mb-6 mx-auto md:mx-0" />
                <h3 className="font-bold text-2xl mb-4">Seamless Integration</h3>
                <p className="text-muted-foreground text-lg">Engineers adapt to your timezone, tools, and agile processes instantly.</p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.4}>
              <div className="p-8 rounded-3xl bg-background border hover:shadow-lg transition-all text-center md:text-left h-full flex flex-col">
                <Clock className="w-12 h-12 text-primary mb-6 mx-auto md:mx-0" />
                <h3 className="font-bold text-2xl mb-4">Flexible Scaling</h3>
                <p className="text-muted-foreground text-lg">Scale up or down rapidly based on your project demands without long-term risk.</p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Talent for every technical need</h2>
              <p className="text-xl text-muted-foreground">Select the exact skills your project requires from our bench of 100+ engineers.</p>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={0.2}>
            <Tabs defaultValue="web" className="max-w-5xl mx-auto">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 h-auto p-2 bg-muted rounded-2xl mb-8">
                <TabsTrigger value="web" className="py-4 text-base font-bold rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm">Web</TabsTrigger>
                <TabsTrigger value="mobile" className="py-4 text-base font-bold rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm">Mobile</TabsTrigger>
                <TabsTrigger value="ai" className="py-4 text-base font-bold rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm">AI/ML</TabsTrigger>
                <TabsTrigger value="design" className="py-4 text-base font-bold rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm">UI/UX</TabsTrigger>
                <TabsTrigger value="devops" className="py-4 text-base font-bold rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm">DevOps</TabsTrigger>
                <TabsTrigger value="qa" className="py-4 text-base font-bold rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm">QA</TabsTrigger>
              </TabsList>
              
              <div className="p-10 rounded-[3rem] border bg-card shadow-xl shadow-black/5">
                {[
                  { id: "web", title: "Web Developers", desc: "Hire expert full-stack, frontend, and backend developers to build scalable web applications.", skills: ["React", "Node.js", "Next.js", "Python", "Java", "PHP", "Vue.js", "TypeScript"], count: "50+" },
                  { id: "mobile", title: "Mobile Developers", desc: "Native and cross-platform mobile app developers to bring your product to iOS and Android.", skills: ["Swift", "Kotlin", "React Native", "Flutter", "Objective-C", "Java"], count: "35+" },
                  { id: "ai", title: "AI & ML Engineers", desc: "Data scientists and applied AI engineers to build intelligent features, RAG pipelines, and production ML systems.", skills: ["PyTorch", "TensorFlow", "LangChain", "OpenAI APIs", "Vector DBs", "MLOps"], count: "25+" },
                  { id: "design", title: "UI/UX Designers", desc: "Product designers who own discovery, interaction design, and visual systems end-to-end.", skills: ["Figma", "Design Systems", "User Research", "Prototyping", "Motion", "Webflow"], count: "20+" },
                  { id: "devops", title: "DevOps Engineers", desc: "Infrastructure specialists for cloud architecture, Kubernetes, observability, and CI/CD pipelines.", skills: ["AWS", "GCP", "Azure", "Kubernetes", "Terraform", "Docker", "CI/CD"], count: "18+" },
                  { id: "qa", title: "QA Engineers", desc: "Manual and automation specialists who ship reliable software at velocity.", skills: ["Playwright", "Cypress", "Selenium", "Appium", "Jest", "TestRail"], count: "22+" }
                ].map(tab => (
                  <TabsContent key={tab.id} value={tab.id} className="m-0 focus-visible:outline-none animate-in fade-in zoom-in duration-300">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                      <div>
                        <h3 className="text-3xl font-bold mb-6">{tab.title}</h3>
                        <p className="text-muted-foreground text-lg leading-relaxed mb-10">{tab.desc}</p>
                        <div className="grid grid-cols-2 gap-4">
                          {tab.skills.map(t => (
                            <div key={t} className="flex items-center gap-3">
                              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> 
                              <span className="font-bold text-foreground">{t}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-primary/5 border border-primary/20 rounded-[2rem] p-12 flex flex-col justify-center items-center text-center">
                        <div className="text-7xl font-bold text-primary mb-4 tracking-tighter">{tab.count}</div>
                        <div className="font-bold text-xl text-foreground mb-8">Available Engineers</div>
                        <Button size="lg" className="h-14 px-8 text-lg w-full max-w-xs" onClick={() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" })}>
                          Hire {tab.title.split(" ")[0]}
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </div>
            </Tabs>
          </RevealOnScroll>
        </div>
      </section>

      {/* Engagement comparison table */}
      <section className="py-32 bg-card border-y">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Compare engagement models</h2>
              <p className="text-xl text-muted-foreground">Pick the engagement that matches how you actually want to work with the team.</p>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.1}>
            <div className="overflow-x-auto rounded-[2rem] border bg-background shadow-xl shadow-black/5">
              <table className="w-full text-left min-w-[720px]">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground"></th>
                    <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">Hourly</th>
                    <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">Part-time</th>
                    <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">Full-time</th>
                    <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-primary">Dedicated Team</th>
                  </tr>
                </thead>
                <tbody>
                  {ENGAGEMENT_COMPARISON.map((row) => (
                    <tr key={row.feature} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="py-5 px-6 font-bold text-foreground">{row.feature}</td>
                      {(["hourly", "parttime", "fulltime", "dedicated"] as const).map((k) => {
                        const v = row[k];
                        return (
                          <td key={k} className="py-5 px-6 text-muted-foreground font-medium">
                            {typeof v === "boolean" ? (
                              v ? <Check className="w-5 h-5 text-primary" /> : <X className="w-5 h-5 text-muted-foreground/40" />
                            ) : v}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Process timeline */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">From intake to first commit</h2>
              <p className="text-xl text-muted-foreground">A predictable, five-step path that gets engineers shipping inside your stack.</p>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.1}>
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-px" aria-hidden />
              <div className="space-y-10">
                {PROCESS.map((p, i) => (
                  <div key={p.step} className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}>
                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-primary border-4 border-background shadow-lg z-10 mt-8" aria-hidden />
                    <div className={`pl-20 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                      <div className="rounded-3xl border bg-card p-8 inline-block w-full">
                        <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">Step {p.step}</div>
                        <h3 className="text-2xl font-bold mb-3">{p.title}</h3>
                        <p className="text-muted-foreground text-base leading-relaxed">{p.desc}</p>
                      </div>
                    </div>
                    <div className="hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 bg-card border-y">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Hiring questions, answered</h2>
              <p className="text-xl text-muted-foreground">Quick answers to what enterprise buyers ask us most.</p>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.1}>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {HIRE_FAQS.map((f, i) => (
                <AccordionItem key={i} value={`hf-${i}`} className="border bg-background rounded-2xl px-6">
                  <AccordionTrigger className="text-left text-lg font-bold hover:no-underline py-6">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </RevealOnScroll>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry-form" className="py-32 bg-card border-t relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <RevealOnScroll>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Request Developer Profiles</h2>
                <p className="text-xl text-muted-foreground">Tell us what you need. We'll send you curated resumes of available engineers within 24 hours.</p>
              </RevealOnScroll>
            </div>
            
            <RevealOnScroll delay={0.2}>
              <div className="bg-background border shadow-2xl shadow-black/5 rounded-[3rem] p-8 md:p-16">
                {formState === "success" ? (
                  <div className="py-16 text-center animate-in fade-in zoom-in duration-500">
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 className="w-12 h-12 text-primary" />
                    </div>
                    <h3 className="text-4xl font-bold mb-4">Request Received</h3>
                    <p className="text-xl text-muted-foreground max-w-lg mx-auto">Our talent team is reviewing your requirements and will reach out shortly with matched profiles.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label htmlFor="hire-first" className="text-sm font-bold uppercase tracking-wider">First Name</label>
                        <input id="hire-first" name="firstName" required type="text" className="w-full h-14 rounded-xl border bg-muted/30 px-5 focus:ring-2 focus:ring-primary outline-none transition-all text-lg" />
                      </div>
                      <div className="space-y-3">
                        <label htmlFor="hire-last" className="text-sm font-bold uppercase tracking-wider">Last Name</label>
                        <input id="hire-last" name="lastName" required type="text" className="w-full h-14 rounded-xl border bg-muted/30 px-5 focus:ring-2 focus:ring-primary outline-none transition-all text-lg" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label htmlFor="hire-email" className="text-sm font-bold uppercase tracking-wider">Work Email</label>
                      <input id="hire-email" name="email" required type="email" className="w-full h-14 rounded-xl border bg-muted/30 px-5 focus:ring-2 focus:ring-primary outline-none transition-all text-lg" />
                    </div>
                    <div className="space-y-3">
                      <label htmlFor="hire-engagement" className="text-sm font-bold uppercase tracking-wider">Engagement Model</label>
                      <select id="hire-engagement" name="engagement" className="w-full h-14 rounded-xl border bg-muted/30 px-5 focus:ring-2 focus:ring-primary outline-none transition-all text-lg appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1em] bg-[right_1.25rem_center] bg-no-repeat">
                        <option>Full-time Dedicated</option>
                        <option>Part-time / Hourly</option>
                        <option>Project Based</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label htmlFor="hire-details" className="text-sm font-bold uppercase tracking-wider">Roles Needed & Project Details</label>
                      <textarea id="hire-details" name="details" required rows={5} className="w-full rounded-xl border bg-muted/30 p-5 focus:ring-2 focus:ring-primary outline-none transition-all resize-none text-lg"></textarea>
                    </div>
                    <MagneticButton size="lg" className="w-full h-16 text-lg font-bold">Request Profiles <ArrowRight className="ml-2 w-5 h-5" /></MagneticButton>
                  </form>
                )}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </Layout>
  );
}
