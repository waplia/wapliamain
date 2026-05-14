import { Link } from "wouter";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { BLOG_POSTS } from "@/data/blogIndex";

export default function Blog() {
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () => BLOG_POSTS.filter((p) => (p.title + " " + p.excerpt).toLowerCase().includes(q.toLowerCase())),
    [q],
  );
  return (
    <>
      <SEO
        title="Blog"
        description="Engineering, AI, blockchain and product insights from the Waplia Digital Solutions team."
      />
      <section className="bg-gradient-to-br from-slate-950 via-indigo-900 to-cyan-900 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
            Insights & Deep Dives
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            {BLOG_POSTS.length}+ in-depth guides on building modern apps, AI products, and digital businesses.
          </p>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles…"
            className="mx-auto mt-8 block w-full max-w-xl rounded-full border border-white/30 bg-white/10 px-6 py-3 text-white placeholder:text-white/70 backdrop-blur focus:border-white focus:outline-none"
          />
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: i * 0.02 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                {post.hero && (
                  <div className="aspect-[16/9] overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <img
                      src={post.hero}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="line-clamp-2 text-lg font-semibold text-slate-900 group-hover:text-cyan-600 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                </div>
              </Link>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-slate-500">No posts match your search.</p>
          )}
        </div>
      </section>
    </>
  );
}
