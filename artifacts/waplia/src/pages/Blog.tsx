import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { blogPosts } from "@/data/blogPosts";
import { Calendar, Clock, Search, Tag } from "lucide-react";
import { Link } from "wouter";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { NewsletterForm } from "@/components/primitives/NewsletterForm";
import { useState } from "react";
import featuredImg from "@/assets/images/blog-featured.webp";

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 4;

  const categories = ["All", ...Array.from(new Set(blogPosts.map(p => p.category)))];

  const filteredPosts = blogPosts.filter(post => {
    const matchesFilter = filter === "All" || post.category === filter;
    const matchesSearch = search === "" || post.title.toLowerCase().includes(search.toLowerCase()) || post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const featuredPost = blogPosts[0];
  const showFeatured = filter === "All" && search === "" && page === 1;
  const gridPosts = filter === "All" && search === ""
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;
  const totalPages = Math.max(1, Math.ceil(gridPosts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const shownPosts = gridPosts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const goToPage = (p: number) => {
    setPage(p);
    if (typeof window !== "undefined") window.scrollTo({ top: 200, behavior: "smooth" });
  };

  const handleFilterChange = (cat: string) => { setFilter(cat); setPage(1); };
  const handleSearchChange = (v: string) => { setSearch(v); setPage(1); };

  return (
    <Layout>
      <SEO
        title="Engineering Blog - Waplia"
        description="Insights, tutorials, and perspectives from Waplia's engineering team on software development, AI, and cloud architecture."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://waplia.com/" },
              { "@type": "ListItem", position: 2, name: "Blog", item: "https://waplia.com/blog" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Waplia Engineering Blog",
            url: "https://waplia.com/blog",
            blogPost: blogPosts.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              description: p.excerpt,
              datePublished: p.isoDate,
              author: { "@type": "Organization", name: "Waplia Engineering Team" },
              articleSection: p.category,
            })),
          },
        ]}
      />

      <section className="pt-32 pb-16 md:pt-40 md:pb-24 border-b bg-card">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <RevealOnScroll>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Engineering Insights</h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Thoughts, tutorials, and deep dives from our engineers on software architecture, design patterns, and emerging tech.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          
          {/* Featured Post (if All is selected and no search) */}
          {showFeatured && (
            <RevealOnScroll>
              <Link href={`/blog/${featuredPost.slug}`} className="mb-24 block rounded-[3rem] overflow-hidden border bg-card hover:shadow-2xl hover:border-primary/30 transition-all group">
                <div className="grid lg:grid-cols-2">
                  <div className="relative aspect-square lg:aspect-auto overflow-hidden bg-muted">
                    <img 
                      src={featuredImg} 
                      alt={featuredPost.title} 
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-6 left-6">
                      <span className="bg-background/90 backdrop-blur-md px-4 py-2 text-sm font-bold rounded-xl border shadow-sm">
                        {featuredPost.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-10 lg:p-16 flex flex-col justify-center">
                    <div className="flex items-center gap-6 text-sm font-bold text-muted-foreground mb-6 uppercase tracking-wider">
                      <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {featuredPost.date}</span>
                      <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {featuredPost.readTime}</span>
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight group-hover:text-primary transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary uppercase tracking-wider">Featured</span>
                      <span>By the Waplia Engineering Team</span>
                    </div>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          )}

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-3 space-y-12">
              <div>
                <h3 className="font-bold text-lg mb-4">Search</h3>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Search articles..." 
                    className="w-full h-14 pl-12 pr-4 rounded-2xl border bg-card focus:ring-2 focus:ring-primary outline-none transition-all text-base"
                    value={search}
                    onChange={(e) => handleSearchChange(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => handleFilterChange(cat)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                        filter === cat 
                          ? "bg-primary text-primary-foreground" 
                          : "bg-card border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Tag className="w-4 h-4" /> Trending tags</h3>
                <div className="flex flex-wrap gap-2">
                  {["AI/ML", "Cloud", "DevOps", "Mobile", "FinTech", "Security", "SaaS", "React", "Kubernetes", "Edge"].map(tag => (
                    <button
                      key={tag}
                      onClick={() => { setSearch(tag); setPage(1); }}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-card border hover:border-primary/50 hover:text-primary transition-colors text-muted-foreground"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/20">
                <h3 className="font-bold text-xl mb-4">Newsletter</h3>
                <p className="text-muted-foreground mb-6">Get our latest engineering insights delivered to your inbox.</p>
                <NewsletterForm variant="stacked" />
              </div>
            </div>

            {/* Post Grid */}
            <div className="lg:col-span-9">
              {gridPosts.length === 0 ? (
                <div className="text-center py-20 border rounded-[3rem] bg-card border-dashed">
                  <h3 className="text-2xl font-bold mb-2">No articles found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-8">
                  {shownPosts.map((post, i) => (
                    <RevealOnScroll key={post.slug} delay={i * 0.1}>
                      <Link href={`/blog/${post.slug}`} className="group flex flex-col border rounded-[2.5rem] overflow-hidden bg-card hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300 h-full">
                        <div className="aspect-[16/10] w-full relative overflow-hidden bg-muted">
                          <img 
                            src={post.coverImageUrl} 
                            alt={post.title} 
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="bg-background/90 backdrop-blur-sm px-3 py-1.5 text-xs font-bold rounded-lg border">
                              {post.category}
                            </span>
                          </div>
                        </div>
                        
                        <div className="p-8 flex flex-col flex-1">
                          <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">
                            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
                            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime}</span>
                          </div>
                          
                          <h3 className="font-bold text-2xl mb-4 leading-snug group-hover:text-primary transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground text-lg mb-8 line-clamp-2 flex-1">
                            {post.excerpt}
                          </p>
                          
                          <div className="mt-auto pt-6 border-t flex items-center justify-between text-sm font-bold text-muted-foreground">
                            <span className="flex items-center gap-1.5"><Tag className="w-4 h-4" /> {post.category}</span>
                            <span>Engineering Team</span>
                          </div>
                        </div>
                      </Link>
                    </RevealOnScroll>
                  ))}
                </div>
              )}

              {totalPages > 1 && (
                <nav className="mt-16 flex items-center justify-center gap-2" aria-label="Blog pagination">
                  <button
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage === 1}
                    className="px-4 py-2.5 rounded-xl border bg-card font-bold text-sm hover:border-primary/50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    aria-label="Previous page"
                  >
                    Prev
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => goToPage(p)}
                      aria-current={p === safePage ? "page" : undefined}
                      className={`min-w-[44px] h-11 px-3 rounded-xl border font-bold text-sm transition-colors ${
                        p === safePage
                          ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                          : "bg-card hover:border-primary/50 text-foreground"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage === totalPages}
                    className="px-4 py-2.5 rounded-xl border bg-card font-bold text-sm hover:border-primary/50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    aria-label="Next page"
                  >
                    Next
                  </button>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
