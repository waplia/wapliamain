import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Shield, Code, Zap, Clock, CheckCircle2 } from "lucide-react";
import hireImg from "@/assets/images/hire-hero.png";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
      />

      <section className="relative min-h-[60vh] flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/90 backdrop-blur-[1px] z-10" />
          <img src={hireImg} alt="Abstract code syntax" className="w-full h-full object-cover" />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Elite Engineering Talent
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Scale your team with world-class engineers.</h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
            Skip the hiring headache. Integrate verified, senior-level developers directly into your workflow in days, not months.
          </p>
        </div>
      </section>

      <section className="py-24 bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6">
              <Shield className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Verified Talent</h3>
              <p className="text-muted-foreground text-sm">Rigorous technical vetting. Only the top 2% of applicants make it to our team.</p>
            </div>
            <div className="p-6">
              <Code className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Your IP, Protected</h3>
              <p className="text-muted-foreground text-sm">Strict NDAs and secure environments. You own 100% of the code produced.</p>
            </div>
            <div className="p-6">
              <Zap className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Seamless Integration</h3>
              <p className="text-muted-foreground text-sm">Engineers adapt to your timezone, tools, and agile processes instantly.</p>
            </div>
            <div className="p-6">
              <Clock className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Flexible Scaling</h3>
              <p className="text-muted-foreground text-sm">Scale up or down rapidly based on your project demands without long-term risk.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Talent for every technical need</h2>
            <p className="text-lg text-muted-foreground">Select the exact skills your project requires.</p>
          </div>

          <Tabs defaultValue="web" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 h-auto p-1 bg-muted">
              <TabsTrigger value="web" className="py-3">Web Devs</TabsTrigger>
              <TabsTrigger value="mobile" className="py-3">Mobile Devs</TabsTrigger>
              <TabsTrigger value="ai" className="py-3">AI/ML</TabsTrigger>
              <TabsTrigger value="design" className="py-3">UI/UX</TabsTrigger>
              <TabsTrigger value="devops" className="py-3">DevOps</TabsTrigger>
              <TabsTrigger value="qa" className="py-3">QA</TabsTrigger>
            </TabsList>
            
            <div className="mt-8 p-8 rounded-2xl border bg-card">
              <TabsContent value="web" className="m-0 focus-visible:outline-none">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Web Developers</h3>
                    <p className="text-muted-foreground mb-6">Hire expert full-stack, frontend, and backend developers to build scalable web applications.</p>
                    <div className="grid grid-cols-2 gap-3">
                      {["React", "Node.js", "Next.js", "Python", "Java", "PHP", "Vue.js", "Ruby"].map(t => (
                        <div key={t} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> <span className="font-medium text-sm">{t}</span></div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-muted rounded-xl p-6 flex flex-col justify-center items-center text-center">
                    <div className="text-4xl font-bold text-primary mb-2">50+</div>
                    <div className="font-medium text-foreground mb-4">Available Engineers</div>
                    <Button onClick={() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" })}>Hire Web Devs</Button>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="mobile" className="m-0 focus-visible:outline-none">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Mobile Developers</h3>
                    <p className="text-muted-foreground mb-6">Native and cross-platform mobile app developers to bring your product to iOS and Android.</p>
                    <div className="grid grid-cols-2 gap-3">
                      {["Swift", "Kotlin", "React Native", "Flutter", "Objective-C", "Java"].map(t => (
                        <div key={t} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> <span className="font-medium text-sm">{t}</span></div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-muted rounded-xl p-6 flex flex-col justify-center items-center text-center">
                    <div className="text-4xl font-bold text-primary mb-2">35+</div>
                    <div className="font-medium text-foreground mb-4">Available Engineers</div>
                    <Button onClick={() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" })}>Hire Mobile Devs</Button>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="ai" className="m-0 focus-visible:outline-none">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">AI & ML Engineers</h3>
                    <p className="text-muted-foreground mb-6">Data scientists and applied AI engineers to build intelligent features, RAG pipelines, and production ML systems.</p>
                    <div className="grid grid-cols-2 gap-3">
                      {["PyTorch", "TensorFlow", "LangChain", "OpenAI APIs", "Vector DBs", "MLOps", "Computer Vision", "NLP"].map(t => (
                        <div key={t} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> <span className="font-medium text-sm">{t}</span></div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-muted rounded-xl p-6 flex flex-col justify-center items-center text-center">
                    <div className="text-4xl font-bold text-primary mb-2">25+</div>
                    <div className="font-medium text-foreground mb-4">Available Engineers</div>
                    <Button onClick={() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" })}>Hire AI Engineers</Button>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="design" className="m-0 focus-visible:outline-none">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">UI/UX Designers</h3>
                    <p className="text-muted-foreground mb-6">Product designers who own discovery, interaction design, and visual systems end-to-end.</p>
                    <div className="grid grid-cols-2 gap-3">
                      {["Figma", "Design Systems", "User Research", "Prototyping", "Motion", "Accessibility", "Webflow", "Framer"].map(t => (
                        <div key={t} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> <span className="font-medium text-sm">{t}</span></div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-muted rounded-xl p-6 flex flex-col justify-center items-center text-center">
                    <div className="text-4xl font-bold text-primary mb-2">20+</div>
                    <div className="font-medium text-foreground mb-4">Available Designers</div>
                    <Button onClick={() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" })}>Hire Designers</Button>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="devops" className="m-0 focus-visible:outline-none">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">DevOps & Platform Engineers</h3>
                    <p className="text-muted-foreground mb-6">Infrastructure specialists for cloud architecture, Kubernetes, observability, and CI/CD pipelines.</p>
                    <div className="grid grid-cols-2 gap-3">
                      {["AWS", "GCP", "Azure", "Kubernetes", "Terraform", "Docker", "GitHub Actions", "Datadog"].map(t => (
                        <div key={t} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> <span className="font-medium text-sm">{t}</span></div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-muted rounded-xl p-6 flex flex-col justify-center items-center text-center">
                    <div className="text-4xl font-bold text-primary mb-2">18+</div>
                    <div className="font-medium text-foreground mb-4">Available Engineers</div>
                    <Button onClick={() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" })}>Hire DevOps</Button>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="qa" className="m-0 focus-visible:outline-none">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">QA & Test Engineers</h3>
                    <p className="text-muted-foreground mb-6">Manual and automation specialists who ship reliable software at velocity.</p>
                    <div className="grid grid-cols-2 gap-3">
                      {["Playwright", "Cypress", "Selenium", "Appium", "Jest", "k6", "Postman", "TestRail"].map(t => (
                        <div key={t} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> <span className="font-medium text-sm">{t}</span></div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-muted rounded-xl p-6 flex flex-col justify-center items-center text-center">
                    <div className="text-4xl font-bold text-primary mb-2">22+</div>
                    <div className="font-medium text-foreground mb-4">Available Engineers</div>
                    <Button onClick={() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" })}>Hire QA Engineers</Button>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </section>

      <section id="inquiry-form" className="py-24 bg-card border-t">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4">Request Developer Profiles</h2>
              <p className="text-muted-foreground">Tell us what you need. We'll send you curated resumes of available engineers within 24 hours.</p>
            </div>
            
            {formState === "success" ? (
              <div className="p-8 text-center bg-primary/10 border border-primary/20 rounded-2xl">
                <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Request Received!</h3>
                <p className="text-muted-foreground">Our talent team is reviewing your requirements and will reach out shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="hire-first" className="text-sm font-medium">First Name</label>
                    <input id="hire-first" name="firstName" required type="text" className="w-full h-12 rounded-lg border bg-background px-4 focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="hire-last" className="text-sm font-medium">Last Name</label>
                    <input id="hire-last" name="lastName" required type="text" className="w-full h-12 rounded-lg border bg-background px-4 focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="hire-email" className="text-sm font-medium">Work Email</label>
                  <input id="hire-email" name="email" required type="email" className="w-full h-12 rounded-lg border bg-background px-4 focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="hire-engagement" className="text-sm font-medium">Engagement Model</label>
                  <select id="hire-engagement" name="engagement" className="w-full h-12 rounded-lg border bg-background px-4 focus:ring-2 focus:ring-primary outline-none">
                    <option>Full-time Dedicated</option>
                    <option>Part-time / Hourly</option>
                    <option>Project Based</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="hire-details" className="text-sm font-medium">Roles Needed & Project Details</label>
                  <textarea id="hire-details" name="details" required rows={4} className="w-full rounded-lg border bg-background p-4 focus:ring-2 focus:ring-primary outline-none"></textarea>
                </div>
                <Button size="lg" className="w-full h-12 text-base">Request Profiles</Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
