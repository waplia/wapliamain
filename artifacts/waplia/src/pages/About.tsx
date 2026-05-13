import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { offices } from "@/data/offices";
import { stats } from "@/data/stats";
import { milestones } from "@/data/milestones";
import { leadership } from "@/data/leadership";
import aboutImg from "@/assets/images/about-hero.webp";
import { CheckCircle2, Globe2, Award, Users, Coffee, Heart, Trophy, Star } from "lucide-react";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import { Link } from "wouter";

export default function About() {
  const values = [
    { title: "Engineering Excellence", desc: "We don't compromise on code quality or architecture. Every solution is built to scale and endure." },
    { title: "Client Partnership", desc: "We act as an extension of your team, not just a vendor. Your success is our primary metric." },
    { title: "Continuous Innovation", desc: "We stay ahead of the technology curve so our clients don't have to worry about obsolescence." },
    { title: "Global Perspective", desc: "We leverage diverse talent across timezones to bring the best ideas and round-the-clock delivery." }
  ];

  return (
    <Layout>
      <SEO
        title="About Us - Waplia Digital Solutions"
        description="Learn about our mission, vision, and the global team behind Waplia Digital Solutions."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "About", item: "https://waplia.com/about" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About Waplia Digital Solutions",
            url: "https://waplia.com/about",
          },
        ]}
      />

      <section className="relative min-h-[70vh] flex items-center pt-32 pb-24 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <img src={aboutImg} alt="Abstract map nodes" loading="lazy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] z-10" />
          <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-primary/20 blur-[140px] rounded-full z-10" />
          <div className="absolute -bottom-40 -right-40 w-[700px] h-[700px] bg-purple-500/20 blur-[140px] rounded-full z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-10" />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 max-w-5xl text-center">
          <RevealOnScroll>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Building the future <br/>of digital.</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Waplia Digital Solutions was founded with a single mission: to deliver Silicon Valley-grade software engineering to ambitious companies worldwide.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Story & Stats */}
      <section className="py-32 bg-card border-y">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Story</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-xl">
                <p>
                  We saw a gap in the market between high-priced local consultancies and unreliable offshore agencies. Waplia was created to bridge that gap—offering world-class engineering, transparent communication, and reliable delivery.
                </p>
                <p>
                  Today, we are a global team of over 100 engineers, designers, and product managers working across 4 offices. We've delivered over 500 successful projects for startups, SMEs, and Fortune 500 enterprises.
                </p>
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={0.2}>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-background border border-border/50 shadow-lg p-10 rounded-[2.5rem] text-center">
                  <div className="text-5xl font-bold text-primary mb-3">{stats.projects}</div>
                  <div className="text-sm font-bold text-foreground uppercase tracking-wider">Projects Delivered</div>
                </div>
                <div className="bg-background border border-border/50 shadow-lg p-10 rounded-[2.5rem] text-center mt-12">
                  <div className="text-5xl font-bold text-primary mb-3">{stats.engineers}</div>
                  <div className="text-sm font-bold text-foreground uppercase tracking-wider">Expert Engineers</div>
                </div>
                <div className="bg-background border border-border/50 shadow-lg p-10 rounded-[2.5rem] text-center -mt-12">
                  <div className="text-5xl font-bold text-primary mb-3">{stats.countries}</div>
                  <div className="text-sm font-bold text-foreground uppercase tracking-wider">Countries Served</div>
                </div>
                <div className="bg-background border border-border/50 shadow-lg p-10 rounded-[2.5rem] text-center">
                  <div className="text-5xl font-bold text-primary mb-3">{stats.experience}</div>
                  <div className="text-sm font-bold text-foreground uppercase tracking-wider">Years Experience</div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-card to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">What Drives Us</h2>
              <p className="text-xl text-muted-foreground">Our core values dictate every line of code we write and every decision we make.</p>
            </RevealOnScroll>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <div className="glass p-10 rounded-[2.5rem] flex gap-6 h-full">
                  <CheckCircle2 className="w-10 h-10 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-2xl mb-4">{v.title}</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-32 bg-card border-y">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Leadership Team</h2>
              <p className="text-xl text-muted-foreground">The experienced minds guiding our engineering and product strategy.</p>
            </RevealOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((leader, i) => (
              <RevealOnScroll key={leader.id} delay={i * 0.1}>
                <div className="bg-background border rounded-[2.5rem] p-8 text-center hover:shadow-xl transition-all">
                  <div className={`w-32 h-32 mx-auto rounded-full mb-6 bg-gradient-to-br ${leader.avatarGradient} p-1`}>
                    <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                      <span className="text-3xl font-bold text-foreground">
                        {leader.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{leader.name}</h3>
                  <div className="text-primary font-bold mb-6">{leader.role}</div>
                  <p className="text-muted-foreground leading-relaxed">{leader.bio}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-20">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Journey</h2>
              <p className="text-xl text-muted-foreground">Milestones that shaped who we are today.</p>
            </RevealOnScroll>
          </div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 md:before:mx-auto before:-translate-x-px md:before:translate-x-0 before:h-full before:w-0.5 before:bg-border">
            {milestones.map((milestone, i) => (
              <RevealOnScroll key={i} delay={0.1}>
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-8 rounded-3xl">
                    <div className="text-primary font-bold text-xl mb-2">{milestone.year}</div>
                    <h3 className="font-bold text-2xl mb-3">{milestone.title}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-32 bg-card border-t">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <RevealOnScroll>
              <Globe2 className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Global Presence</h2>
              <p className="text-xl text-muted-foreground">Operating seamlessly across timezones to support your business 24/7.</p>
            </RevealOnScroll>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {offices.map((office, i) => (
              <RevealOnScroll key={office.id} delay={i * 0.1}>
                <div className="p-8 rounded-[2rem] border bg-background hover:border-primary/50 transition-colors h-full flex flex-col">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
                    <span className="font-bold text-2xl text-primary">{office.country.substring(0, 2).toUpperCase()}</span>
                  </div>
                  <h3 className="font-bold text-2xl mb-2">{office.city}</h3>
                  <h4 className="font-bold text-muted-foreground mb-6">{office.country}</h4>
                  <p className="text-base text-muted-foreground mb-8 flex-1">
                    {office.addressLine1}<br/>{office.addressLine2}
                  </p>
                  <div className="text-sm font-bold bg-muted py-2 px-4 rounded-xl inline-block text-foreground self-start">
                    {office.timezone}
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
          
          <div className="mt-24 text-center">
            <RevealOnScroll delay={0.2}>
              <h3 className="text-3xl font-bold mb-6">Want to join our global team?</h3>
              <Link href="/hire-developers">
                <MagneticButton size="lg" className="h-14 px-8">View Open Positions</MagneticButton>
              </Link>
            </RevealOnScroll>
          </div>
        </div>
      </section>
      <section className="py-32 bg-card border-t">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <RevealOnScroll>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider mb-6">
                <Heart className="w-4 h-4" /> Life at Waplia
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">A craft-first culture.</h2>
              <p className="text-xl text-muted-foreground">Hackathons, deep-work Fridays, and a serious commitment to mentorship across every studio.</p>
            </RevealOnScroll>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { icon: Coffee, label: "Deep-work Fridays", desc: "No meetings, all build." },
              { icon: Users, label: "Engineer-led squads", desc: "Architects on every project." },
              { icon: Trophy, label: "Quarterly hackathons", desc: "Internal R&D ships externally." },
              { icon: Star, label: "Learning stipend", desc: "$2k/year per engineer." },
            ].map((c, i) => (
              <RevealOnScroll key={c.label} delay={i * 0.05}>
                <div className="p-8 rounded-3xl border bg-background h-full hover:border-primary/50 transition-colors">
                  <c.icon className="w-10 h-10 text-primary mb-6" />
                  <h3 className="font-bold text-lg mb-2">{c.label}</h3>
                  <p className="text-sm text-muted-foreground">{c.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 border-t">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <RevealOnScroll>
              <Award className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Recognition & Awards</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">A decade of recognition from analysts, partners, and the engineering community.</p>
            </RevealOnScroll>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { year: "2025", title: "Top Custom Software Developer", body: "Clutch Global Leaders" },
              { year: "2025", title: "Best AI Implementation", body: "Stevie® Awards for Tech Excellence" },
              { year: "2024", title: "Great Place to Work® Certified", body: "Across 4 of our 5 studios" },
              { year: "2024", title: "Cloud Partner of the Year, EMEA", body: "AWS Partner Network" },
              { year: "2023", title: "FinTech Engineering Partner", body: "Forrester Wave™ Strong Performer" },
              { year: "2023", title: "Inc. 5000 Honoree", body: "Three years running" },
            ].map((a, i) => (
              <RevealOnScroll key={i} delay={i * 0.05}>
                <div className="p-8 rounded-3xl border bg-card h-full hover:border-primary/50 hover:-translate-y-1 transition-all">
                  <div className="text-sm font-bold text-primary uppercase tracking-wider mb-3">{a.year}</div>
                  <h3 className="font-bold text-xl mb-3 leading-snug">{a.title}</h3>
                  <p className="text-sm text-muted-foreground">{a.body}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
