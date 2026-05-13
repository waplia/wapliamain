import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { offices } from "@/data/offices";
import { stats } from "@/data/stats";
import aboutImg from "@/assets/images/about-hero.png";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const values = [
    { title: "Engineering Excellence", desc: "We don't compromise on code quality or architecture." },
    { title: "Client Partnership", desc: "We act as an extension of your team, not just a vendor." },
    { title: "Continuous Innovation", desc: "We stay ahead of the technology curve." },
    { title: "Global Perspective", desc: "We leverage diverse talent across timezones." }
  ];

  return (
    <Layout>
      <SEO 
        title="About Us - Waplia Digital Solutions"
        description="Learn about our mission, vision, and the global team behind Waplia Digital Solutions."
      />

      <section className="relative min-h-[60vh] flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] z-10" />
          <img src={aboutImg} alt="Abstract map nodes" className="w-full h-full object-cover" />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Building the future of digital.</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Waplia Digital Solutions was founded with a single mission: to deliver Silicon Valley-grade software engineering to ambitious companies worldwide.
          </p>
        </div>
      </section>

      <section className="py-24 bg-card border-b border-t">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                <p>
                  We saw a gap in the market between high-priced local consultancies and unreliable offshore agencies. Waplia was created to bridge that gap—offering world-class engineering, transparent communication, and reliable delivery.
                </p>
                <p>
                  Today, we are a global team of over 100 engineers, designers, and product managers working across 4 offices. We've delivered over 500 successful projects for startups, SMEs, and Fortune 500 enterprises.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-background border p-8 rounded-2xl text-center">
                 <div className="text-4xl font-bold text-primary mb-2">{stats.projects}</div>
                 <div className="text-sm font-medium text-foreground uppercase tracking-wider">Projects</div>
               </div>
               <div className="bg-background border p-8 rounded-2xl text-center mt-8">
                 <div className="text-4xl font-bold text-primary mb-2">{stats.engineers}</div>
                 <div className="text-sm font-medium text-foreground uppercase tracking-wider">Engineers</div>
               </div>
               <div className="bg-background border p-8 rounded-2xl text-center -mt-8">
                 <div className="text-4xl font-bold text-primary mb-2">{stats.countries}</div>
                 <div className="text-sm font-medium text-foreground uppercase tracking-wider">Countries</div>
               </div>
               <div className="bg-background border p-8 rounded-2xl text-center">
                 <div className="text-4xl font-bold text-primary mb-2">{stats.experience}</div>
                 <div className="text-sm font-medium text-foreground uppercase tracking-wider">Experience</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What Drives Us</h2>
            <p className="text-lg text-muted-foreground">Our core values dictate every line of code we write and every decision we make.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <div key={i} className="flex gap-4">
                <CheckCircle2 className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-xl mb-2">{v.title}</h4>
                  <p className="text-muted-foreground">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card border-t">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Global Presence</h2>
            <p className="text-lg text-muted-foreground">Operating seamlessly across timezones to support your business 24/7.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map(office => (
              <div key={office.id} className="p-6 rounded-2xl border bg-background">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <span className="font-bold text-primary">{office.country.substring(0, 2).toUpperCase()}</span>
                </div>
                <h3 className="font-bold text-xl mb-1">{office.city}</h3>
                <h4 className="font-medium text-muted-foreground mb-4">{office.country}</h4>
                <p className="text-sm text-muted-foreground mb-4 h-10">
                  {office.addressLine1}<br/>{office.addressLine2}
                </p>
                <div className="text-xs font-mono bg-muted py-1.5 px-3 rounded inline-block text-foreground">
                  {office.timezone}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
