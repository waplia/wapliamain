import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { blogPosts } from "@/data/blogPosts";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { NewsletterForm } from "@/components/primitives/NewsletterForm";

function generateBody(title: string, excerpt: string, category: string) {
  return [
    {
      heading: "Why this matters now",
      paragraphs: [
        excerpt,
        `Across the engagements we run at Waplia, ${category.toLowerCase()} questions surface in nearly every architecture review. The teams that get this right ship faster, hit fewer dead ends, and spend less time arguing with their own infrastructure.`,
      ],
    },
    {
      heading: "The decision framework we use",
      paragraphs: [
        "When we sit down with a new client we walk them through three questions: what does success look like in twelve months, what part of the system carries the most uncertainty, and what would we be willing to throw away in nine months?",
        "Those questions force the conversation away from religious debates about tools and into the territory where engineering judgement actually matters.",
      ],
    },
    {
      heading: "What good looks like in practice",
      paragraphs: [
        "Concretely, the teams shipping the strongest work in this space share a few habits: they invest in observability before scale becomes painful, they automate the boring parts of release engineering early, and they keep their domain models small enough that any senior engineer on the team can hold them in their head.",
        "None of this is novel. The novelty — and the value — comes from doing it consistently when it would be easier not to.",
      ],
    },
    {
      heading: "The traps to avoid",
      paragraphs: [
        "We see the same anti-patterns again and again: premature platform-isation, framework lock-in driven by hiring rather than architecture, and a cultural avoidance of writing things down because \"the code is the documentation\". All of these compound silently for two or three quarters before becoming a five-alarm fire.",
        "If you take one thing away from this piece, let it be that a small amount of disciplined writing — RFCs, ADRs, post-mortems — pays for itself many times over.",
      ],
    },
    {
      heading: "Where to go from here",
      paragraphs: [
        `If you'd like a deeper conversation about ${title.split(":")[0].toLowerCase()}, our architects are happy to compare notes. We do free 45-minute architecture clinics each month for serious engineering teams.`,
      ],
    },
  ];
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Layout>
        <SEO title="Article not found" description="The article you were looking for could not be located." />
        <section className="min-h-[60vh] flex items-center justify-center bg-background pt-32 pb-24">
          <div className="container mx-auto px-4 max-w-xl text-center">
            <div className="text-7xl mb-6">404</div>
            <h1 className="text-4xl font-bold mb-4">Article not found</h1>
            <p className="text-muted-foreground text-lg mb-10">
              That article has either moved or was never published. Browse the rest of the engineering blog instead.
            </p>
            <Link href="/blog">
              <Button size="lg" className="h-14 px-8 text-lg">Back to blog</Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const body = generateBody(post.title, post.excerpt, post.category);
  const related = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2);
  const fallbackRelated = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const relatedPosts = related.length >= 2 ? related : fallbackRelated;

  return (
    <Layout>
      <SEO
        title={post.title}
        description={post.excerpt}
        image={post.coverImageUrl}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Blog", item: "https://waplia.com/blog" },
              { "@type": "ListItem", position: 3, name: post.title, item: `https://waplia.com/blog/${post.slug}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: post.coverImageUrl,
            datePublished: post.isoDate,
            articleSection: post.category,
            author: { "@type": "Organization", name: "Waplia Engineering Team" },
            publisher: {
              "@type": "Organization",
              name: "Waplia Digital Solutions",
              logo: { "@type": "ImageObject", url: "https://waplia.com/favicon.svg" },
            },
            mainEntityOfPage: `https://waplia.com/blog/${post.slug}`,
          },
        ]}
      />

      <article>
        <header className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden border-b bg-card">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-transparent" />
          <div className="container relative z-10 mx-auto px-4 max-w-4xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground mb-8">
              <ArrowLeft className="w-4 h-4" /> All articles
            </Link>
            <RevealOnScroll>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                <Tag className="w-3 h-3" /> {post.category}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-[1.1]">{post.title}</h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8">{post.excerpt}</p>
              <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-muted-foreground uppercase tracking-wider">
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {post.readTime}</span>
                <span>By the Waplia Engineering Team</span>
              </div>
            </RevealOnScroll>
          </div>
        </header>

        <div className="bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="-mt-12 md:-mt-16 mb-16 rounded-[2.5rem] overflow-hidden border shadow-2xl shadow-black/5">
              <img src={post.coverImageUrl} alt={post.title} className="w-full aspect-[16/9] object-cover" />
            </div>

            <div className="prose-lg max-w-none pb-16">
              {body.map((section) => (
                <section key={section.heading} className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-bold mb-5 tracking-tight">{section.heading}</h2>
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="text-lg text-muted-foreground leading-relaxed mb-5">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <div className="p-8 md:p-10 rounded-[2rem] border bg-card mb-20">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">Engineering dispatch</div>
                  <h3 className="text-2xl font-bold mb-2">Get the next one in your inbox.</h3>
                  <p className="text-muted-foreground">Two articles a month, written by our engineers.</p>
                </div>
                <NewsletterForm inputId={`post-${post.slug}-newsletter`} />
              </div>
            </div>
          </div>
        </div>

        <section className="py-20 bg-card border-t">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl font-bold mb-10">Keep reading</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group block rounded-3xl overflow-hidden border bg-background hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <img src={p.coverImageUrl} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">{p.category}</div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-snug">{p.title}</h3>
                    <div className="text-sm font-bold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read article <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </Layout>
  );
}
