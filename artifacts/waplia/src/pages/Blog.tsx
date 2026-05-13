import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { blogPosts } from "@/data/blogPosts";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, Search, Tag } from "lucide-react";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { useState } from "react";
import featuredImg from "@/assets/images/blog-featured.png";
import { Link } from "wouter";

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(4);

  const categories = ["All", ...Array.from(new Set(blogPosts.map(p => p.category)))];

  const filteredPosts = blogPosts.filter(post => {
    const matchesFilter = filter === "All" || post.category === filter;
    const matchesSearch = search === "" || post.title.toLowerCase().includes(search.toLowerCase()) || post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const featuredPost = blogPosts[0];
  const showFeatured = filter === "All" && search === "";
  const gridPosts = showFeatured
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;
  const shownPosts = gridPosts.slice(0, visible);
  const hasMore = visible < gridPosts.length;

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
              datePublished: p.date,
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
              <div className="mb-24 rounded-[3rem] overflow-hidden border bg-card hover:shadow-2xl transition-all group">
                <div className="grid lg:grid-cols-2">
                  <div className="relative aspect-square lg:aspect-auto overflow-hidden bg-muted">
                    <img 
                      src={featuredImg} 
                      alt={featuredPost.title} 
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
              </div>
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
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setFilter(cat)}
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

              <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/20">
                <h3 className="font-bold text-xl mb-4">Newsletter</h3>
                <p className="text-muted-foreground mb-6">Get our latest engineering insights delivered to your inbox.</p>
                <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed!"); }}>
                  <input 
                    type="email" 
                    placeholder="Email address" 
                    required
                    className="w-full h-12 px-4 rounded-xl border bg-background mb-3 outline-none focus:border-primary transition-colors"
                  />
                  <button type="submit" className="w-full h-12 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-colors">
                    Subscribe
                  </button>
                </form>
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
                      <article className="group flex flex-col border rounded-[2.5rem] overflow-hidden bg-card hover:shadow-xl hover:border-primary/30 transition-all h-full">
                        <div className="aspect-[16/10] w-full relative overflow-hidden bg-muted">
                          <img 
                            src={post.coverImageUrl} 
                            alt={post.title} 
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
                      </article>
                    </RevealOnScroll>
                  ))}
                </div>
              )}

              {hasMore && (
                <div className="mt-16 text-center">
                  <button
                    onClick={() => setVisible((v) => v + 4)}
                    className="px-8 py-4 rounded-xl border bg-card hover:bg-muted font-bold text-foreground transition-colors"
                  >
                    Load More Articles
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
