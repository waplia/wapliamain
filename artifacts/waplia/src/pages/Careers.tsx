import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, MapPin, Briefcase, Sparkles } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { careerRoles, careerValues } from "@/data/careers";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";

const TEAMS = ["All", ...Array.from(new Set(careerRoles.map((r) => r.team)))];

export default function Careers() {
  const [team, setTeam] = useState("All");
  const filtered = useMemo(
    () => (team === "All" ? careerRoles : careerRoles.filter((r) => r.team === team)),
    [team],
  );

  return (
    <Layout>
      <SEO
        title="Careers at Waplia"
        description="Join Waplia Digital Solutions — a senior-by-default engineering studio building mobile, AI, and cloud products for clients in 70+ countries."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Careers", item: "https://waplia.com/careers" },
            ],
          },
          ...careerRoles.map((r) => ({
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: r.title,
            description: r.summary,
            employmentType: r.type.toUpperCase().replace(/[- ]/g, "_"),
            hiringOrganization: { "@type": "Organization", name: "Waplia Digital Solutions" },
            jobLocationType: r.location.toLowerCase().includes("remote") ? "TELECOMMUTE" : undefined,
            applicantLocationRequirements: { "@type": "Country", name: "Worldwide" },
          })),
        ]}
      />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden border-b bg-card">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/15 via-primary/10 to-transparent" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="container relative z-10 mx-auto px-4 max-w-5xl text-center">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-8">
              <Briefcase className="w-4 h-4 text-primary" />
              We're hiring across 4 continents
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Careers at Waplia.</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              We're a senior-by-default engineering studio building software for ambitious companies in 70+ countries. If you take craft seriously and like working with grown-ups, you'll fit right in.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">How we work</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {careerValues.map((v) => (
                <div key={v.title} className="p-8 rounded-3xl border bg-card hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300">
                  <Sparkles className="w-6 h-6 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-24 bg-card border-y">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <RevealOnScroll>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Open roles</h2>
              <p className="text-lg text-muted-foreground">{filtered.length} role{filtered.length !== 1 && "s"} currently hiring.</p>
            </RevealOnScroll>
            <div className="flex flex-wrap gap-2">
              {TEAMS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTeam(t)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                    team === t
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "bg-background border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 border rounded-[3rem] bg-background border-dashed">
              <h3 className="text-2xl font-bold mb-2">No open roles in this team right now</h3>
              <p className="text-muted-foreground">Send us a speculative application — we hire opportunistically when the right person turns up.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((role) => (
                <RevealOnScroll key={role.slug}>
                  <details className="group rounded-2xl border bg-background hover:border-primary/30 transition-all overflow-hidden">
                    <summary className="cursor-pointer list-none p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                      <div className="flex-1">
                        <div className="text-xs font-bold uppercase tracking-wider text-primary mb-1">{role.team} · {role.level}</div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2">{role.title}</h3>
                        <p className="text-muted-foreground">{role.summary}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end md:gap-2 md:text-right shrink-0">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted text-xs font-bold">
                          <MapPin className="w-3 h-3" /> {role.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted text-xs font-bold">
                          {role.type}
                        </span>
                        <span className="text-sm font-bold text-primary inline-flex items-center gap-1 mt-1 group-open:rotate-90 transition-transform">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </summary>
                    <div className="px-6 md:px-8 pb-8 grid md:grid-cols-2 gap-8 border-t pt-6">
                      <div>
                        <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">What you'll do</h4>
                        <ul className="space-y-2">
                          {role.responsibilities.map((r) => (
                            <li key={r} className="text-foreground leading-relaxed flex gap-2">
                              <span className="text-primary mt-1">•</span> {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">What we look for</h4>
                        <ul className="space-y-2 mb-6">
                          {role.requirements.map((r) => (
                            <li key={r} className="text-foreground leading-relaxed flex gap-2">
                              <span className="text-primary mt-1">•</span> {r}
                            </li>
                          ))}
                        </ul>
                        <a
                          href={`mailto:careers@waplia.com?subject=Application%20-%20${encodeURIComponent(role.title)}`}
                          className="inline-flex items-center gap-2 px-6 h-12 rounded-full bg-primary text-primary-foreground font-bold hover:gap-3 transition-all shadow-lg shadow-primary/20"
                        >
                          Apply for this role <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </details>
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Don't see the right role?</h2>
            <p className="text-xl text-muted-foreground mb-10">
              We're always open to hearing from senior engineers, designers, and delivery leaders. Tell us what you'd want to work on and we'll get back to you.
            </p>
            <a
              href="mailto:careers@waplia.com?subject=Speculative%20application"
              className="inline-flex items-center gap-2 px-8 h-14 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:gap-3 transition-all shadow-lg shadow-primary/20"
            >
              careers@waplia.com <ArrowRight className="w-5 h-5" />
            </a>
          </RevealOnScroll>
        </div>
      </section>
    </Layout>
  );
}
