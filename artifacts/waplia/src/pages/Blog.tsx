import { SEO } from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { blogPosts } from "@/data/blogPosts";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export default function Blog() {
  return (
    <Layout>
      <SEO 
        title="Engineering Blog - Waplia"
        description="Insights, tutorials, and perspectives from Waplia's engineering team on software development, AI, and cloud architecture."
      />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24 border-b bg-card">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Engineering Insights</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Thoughts, tutorials, and deep dives from our engineers on software architecture, design patterns, and emerging tech.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group flex flex-col border rounded-3xl overflow-hidden bg-card hover:shadow-lg transition-all"
              >
                <div className="aspect-[16/9] w-full relative overflow-hidden bg-muted">
                  <img 
                    src={post.coverImageUrl} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-background/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold rounded-full border">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                  </div>
                  
                  <h3 className="font-bold text-xl mb-3 leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="mt-auto pt-4 border-t">
                    <button className="text-sm font-medium text-primary flex items-center gap-2 group-hover:gap-3 transition-all cursor-not-allowed opacity-80" title="Coming soon">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
