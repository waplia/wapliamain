import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { LEGAL_LAST_UPDATED } from "@/data/legal";

interface LegalDoc {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

interface LegalPageProps {
  doc: LegalDoc;
  path: string;
  description: string;
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function LegalPage({ doc, path, description }: LegalPageProps) {
  const sections = doc.sections.map((s) => ({ ...s, id: slugify(s.heading) }));

  return (
    <Layout>
      <SEO
        title={doc.title}
        description={description}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: doc.title, item: `https://waplia.com${path}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: doc.title,
            description,
            url: `https://waplia.com${path}`,
            dateModified: LEGAL_LAST_UPDATED,
          },
        ]}
      />

      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden border-b bg-card">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-blue-500/5 to-transparent" />
        <div className="container relative z-10 mx-auto px-4 max-w-4xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4" /> Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{doc.title}</h1>
          <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Last updated: {LEGAL_LAST_UPDATED}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12">
            <aside className="lg:col-span-3 order-2 lg:order-1">
              <nav aria-label="Table of contents" className="lg:sticky lg:top-32 p-6 rounded-2xl border bg-card">
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Sections</div>
                <ol className="space-y-2.5 text-sm">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="block text-muted-foreground hover:text-primary leading-snug transition-colors"
                      >
                        <span className="text-primary font-bold mr-2">{String(i + 1).padStart(2, "0")}</span>
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="lg:col-span-9 order-1 lg:order-2">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12">{doc.intro}</p>

              <div className="space-y-12">
                {sections.map((s, i) => (
                  <section key={s.id} id={s.id} className="scroll-mt-32">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight">
                      <span className="text-primary mr-3">{String(i + 1).padStart(2, "0")}.</span>
                      {s.heading}
                    </h2>
                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed">{s.body}</p>
                  </section>
                ))}
              </div>

              <div className="mt-20 p-8 rounded-2xl border bg-card text-center">
                <p className="text-sm text-muted-foreground">
                  Looking for our other policies?{" "}
                  <Link href="/privacy-policy" className="font-bold text-primary hover:underline">Privacy</Link>
                  {" · "}
                  <Link href="/terms-and-conditions" className="font-bold text-primary hover:underline">Terms</Link>
                  {" · "}
                  <Link href="/cookie-policy" className="font-bold text-primary hover:underline">Cookies</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
