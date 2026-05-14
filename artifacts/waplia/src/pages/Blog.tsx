import { Link } from "wouter";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { BLOG_POSTS } from "@/data/blogIndex";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";

type BlogSummary = { slug: string; title: string; excerpt: string; hero?: string };

// Derive lightweight tag suggestions from post titles. The imported blog
// metadata doesn't include explicit tags, so we infer a small canonical
// set of category keywords and surface any that appear in each post title.
const CATEGORY_KEYWORDS = [
  "AI",
  "Mobile",
  "Web",
  "Blockchain",
  "Cloud",
  "eCommerce",
  "SaaS",
  "Healthcare",
  "Education",
  "Fintech",
  "Hire",
  "App Development",
  "Software",
];

function categoriesFor(title: string): string[] {
  const lc = title.toLowerCase();
  return CATEGORY_KEYWORDS.filter((k) => lc.includes(k.toLowerCase()));
}

export default function Blog() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string>("");
  // Live posts come from the CMS; the bundled BLOG_POSTS act as a static
  // fallback so the public site keeps working if the API is unreachable.
  const [livePosts, setLivePosts] = useState<BlogSummary[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}api/blogs`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { blogs: Array<{ slug: string; title: string; excerpt: string; coverImage?: string }> }) => {
        if (cancelled) return;
        setLivePosts(
          (data.blogs || []).map((b) => ({ slug: b.slug, title: b.title, excerpt: b.excerpt, hero: b.coverImage })),
        );
      })
      .catch(() => {
        /* keep static fallback */
      });
    return () => { cancelled = true; };
  }, []);
  // Fall back to the bundled list both when the API is unreachable and when
  // the CMS returns zero posts, so the public site always has content.
  const posts: BlogSummary[] =
    livePosts && livePosts.length > 0 ? livePosts : BLOG_POSTS;

  const filtered = useMemo(
    () =>
      posts.filter((p) => {
        const matchesQ = (p.title + " " + p.excerpt).toLowerCase().includes(q.toLowerCase());
        const matchesCat =
          !category || categoriesFor(p.title).map((c) => c.toLowerCase()).includes(category.toLowerCase());
        return matchesQ && matchesCat;
      }),
    [q, category, posts],
  );
  return (
    <>
      <SEO
        title="Blog"
        description="Engineering, AI, blockchain and product insights from the Waplia Digital Solutions team."
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-900 to-cyan-900 py-24 text-white">
        <MeshGradient />
        <AuroraBackground variant="section" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <h1 className="bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
            Insights & Deep Dives
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            {posts.length}+ in-depth guides on building modern apps, AI products, and digital businesses.
          </p>
          <div className="mx-auto mt-8 block w-full max-w-xl">
            <div className="focus-glow group relative rounded-full">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search articles…"
                aria-label="Search articles"
                className="block w-full rounded-full border border-white/30 bg-white/10 px-6 py-3 pr-14 text-white placeholder:text-white/70 backdrop-blur transition focus:border-cyan-300 focus:bg-white/15 focus:outline-none"
              />
              <span aria-hidden className="pointer-events-none absolute inset-y-0 right-5 flex items-center text-white/70">⌕</span>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setCategory("")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                category === ""
                  ? "bg-white text-slate-900"
                  : "border border-white/30 text-white hover:bg-white/10"
              }`}
            >
              All
            </button>
            {CATEGORY_KEYWORDS.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  category === c
                    ? "bg-white text-slate-900"
                    : "border border-white/30 text-white hover:bg-white/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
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
                className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400/60 gradient-border"
              >
                {post.hero && (
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <img
                      src={post.hero}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  </div>
                )}
                <div className="p-6">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-300">
                    Insight
                    <span aria-hidden className="inline-block h-1 w-1 rounded-full bg-fuchsia-500" />
                  </span>
                  <h3 className="mt-2 line-clamp-2 text-lg font-semibold text-slate-900 transition group-hover:text-cyan-600 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 transition group-hover:gap-2 dark:text-cyan-300">
                    Read article <span aria-hidden>→</span>
                  </span>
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
