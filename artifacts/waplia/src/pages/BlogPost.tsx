import { useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag, Twitter, Linkedin, Link2, Check } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { blogPosts } from "@/data/blogPosts";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { NewsletterForm } from "@/components/primitives/NewsletterForm";

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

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

function generateFaqs(category: string) {
  return [
    {
      q: `How long does a typical ${category.toLowerCase()} engagement take?`,
      a: "Most engagements run between twelve and twenty-six weeks from kickoff to a production-ready first release, depending on integration complexity and the depth of the discovery phase.",
    },
    {
      q: "Do you work fixed-price or time-and-materials?",
      a: "We default to time-and-materials with a tight scope ceiling, because it keeps incentives honest and lets us respond to what we learn during the build. Fixed-price phases are available when scope is genuinely well-known.",
    },
    {
      q: "How do you stay aligned with our internal team?",
      a: "Every engagement gets a shared backlog, weekly demos, and a single slack channel. Our tech lead keeps a running architectural decision log and reviews it with your engineering leadership at the end of every sprint.",
    },
  ];
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);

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
  const faqs = generateFaqs(post.category);
  const toc = body.map((s) => ({ id: slugify(s.heading), heading: s.heading }));
  const related = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2);
  const fallbackRelated = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const relatedPosts = related.length >= 2 ? related : fallbackRelated;

  const url = `https://waplia.com/blog/${post.slug}`;
  const shareTwitter = `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`;
  const shareLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  };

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
              { "@type": "ListItem", position: 3, name: post.title, item: url },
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
            mainEntityOfPage: url,
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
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
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="-mt-12 md:-mt-16 mb-16 rounded-[2.5rem] overflow-hidden border shadow-2xl shadow-black/5 max-w-4xl mx-auto">
              <img src={post.coverImageUrl} alt={post.title} className="w-full aspect-[16/9] object-cover" />
            </div>

            <div className="grid lg:grid-cols-12 gap-12 pb-16">
              <aside className="lg:col-span-3 order-2 lg:order-1">
                <div className="lg:sticky lg:top-32 space-y-6">
                  <nav aria-label="Table of contents" className="p-6 rounded-2xl border bg-card">
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">On this page</div>
                    <ol className="space-y-2.5 text-sm">
                      {toc.map((item, i) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="block text-muted-foreground hover:text-primary leading-snug transition-colors"
                          >
                            <span className="text-primary font-bold mr-2">{String(i + 1).padStart(2, "0")}</span>
                            {item.heading}
                          </a>
                        </li>
                      ))}
                      <li>
                        <a href="#faq" className="block text-muted-foreground hover:text-primary leading-snug transition-colors">
                          <span className="text-primary font-bold mr-2">{String(toc.length + 1).padStart(2, "0")}</span>
                          FAQ
                        </a>
                      </li>
                    </ol>
                  </nav>

                  <div className="p-6 rounded-2xl border bg-card">
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Share</div>
                    <div className="flex items-center gap-2">
                      <a
                        href={shareTwitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Share on Twitter"
                        className="w-10 h-10 rounded-full border bg-background flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                      <a
                        href={shareLinkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Share on LinkedIn"
                        className="w-10 h-10 rounded-full border bg-background flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={copyLink}
                        aria-label="Copy article link"
                        className="w-10 h-10 rounded-full border bg-background flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        {copied ? <Check className="w-4 h-4 text-primary" /> : <Link2 className="w-4 h-4" />}
                      </button>
                      {copied && <span className="text-xs font-bold text-primary ml-1">Copied!</span>}
                    </div>
                  </div>
                </div>
              </aside>

              <div className="lg:col-span-9 order-1 lg:order-2">
                <div className="prose-lg max-w-none">
                  {body.map((section) => (
                    <section key={section.heading} id={slugify(section.heading)} className="mb-12 scroll-mt-32">
                      <h2 className="text-2xl md:text-3xl font-bold mb-5 tracking-tight">{section.heading}</h2>
                      {section.paragraphs.map((p, i) => (
                        <p key={i} className="text-lg text-muted-foreground leading-relaxed mb-5">
                          {p}
                        </p>
                      ))}
                    </section>
                  ))}

                  <section id="faq" className="mt-16 scroll-mt-32">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 tracking-tight">Frequently asked questions</h2>
                    <div className="space-y-4">
                      {faqs.map((f) => (
                        <details key={f.q} className="group p-6 rounded-2xl border bg-card">
                          <summary className="cursor-pointer font-bold text-lg list-none flex items-start justify-between gap-4">
                            <span>{f.q}</span>
                            <span className="text-primary text-2xl leading-none transition-transform group-open:rotate-45">+</span>
                          </summary>
                          <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
                        </details>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="mt-16 p-8 md:p-10 rounded-[2rem] border bg-card">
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
