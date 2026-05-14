import { Link } from "wouter";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Tag } from "lucide-react";
import { SEO } from "@/components/SEO";
import { BLOG_POSTS } from "@/data/blogIndex";
import { BLOG_CATEGORIES, categoryForBlogSlug, type BlogCategory } from "@/data/blogCategoryMap";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";
import { GlowButton } from "@/components/visuals/GlowButton";

type BlogSummary = {
  slug: string;
  title: string;
  excerpt: string;
  hero?: string;
  category: BlogCategory;
  author?: string;
  publishedAt?: string;
  readingMinutes?: number;
};

const PAGE_SIZE = 12;
// Posts published within this many days get a "New" pill. Only ever shown
// for posts with a real CMS publishedAt — bundled posts never get a date.
const NEW_THRESHOLD_DAYS = 30;

function isRecent(iso?: string): boolean {
  if (!iso) return false;
  const d = new Date(iso).getTime();
  if (Number.isNaN(d)) return false;
  return Date.now() - d < NEW_THRESHOLD_DAYS * 24 * 60 * 60 * 1000;
}

function formatDate(iso?: string): string | undefined {
  if (!iso) return undefined;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default function Blog() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<BlogCategory | "">("");
  const [page, setPage] = useState(1);

  // Live posts come from the CMS; the bundled BLOG_POSTS act as a static
  // fallback so the public site keeps working if the API is unreachable.
  const [livePosts, setLivePosts] = useState<BlogSummary[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}api/blogs`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: {
        blogs: Array<{
          slug: string;
          title: string;
          excerpt: string;
          coverImage?: string;
          category?: string;
          author?: string;
          publishedAt?: string;
        }>;
      }) => {
        if (cancelled) return;
        setLivePosts(
          (data.blogs || []).map((b) => ({
            slug: b.slug,
            title: b.title,
            excerpt: b.excerpt,
            hero: b.coverImage,
            category: (BLOG_CATEGORIES as readonly string[]).includes(b.category ?? "")
              ? (b.category as BlogCategory)
              : categoryForBlogSlug(b.slug, b.title),
            author: b.author,
            publishedAt: b.publishedAt,
            readingMinutes: (b as { readingMinutes?: number }).readingMinutes,
          })),
        );
      })
      .catch(() => {
        /* keep static fallback */
      });
    return () => { cancelled = true; };
  }, []);

  // Fall back to the bundled list both when the API is unreachable and when
  // the CMS returns zero posts.
  const posts: BlogSummary[] = useMemo(
    () =>
      livePosts && livePosts.length > 0
        ? livePosts
        : BLOG_POSTS.map((p) => ({
            slug: p.slug,
            title: p.title,
            excerpt: p.excerpt,
            hero: p.hero,
            category: categoryForBlogSlug(p.slug, p.title),
          })),
    [livePosts],
  );

  // Count posts per category so we only show chips that actually have
  // content, and we can show the count next to the chip.
  const categoryCounts = useMemo(() => {
    const map = new Map<BlogCategory, number>();
    for (const p of posts) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, [posts]);

  const filtered = useMemo(
    () =>
      posts.filter((p) => {
        const matchesQ = (p.title + " " + p.excerpt).toLowerCase().includes(q.toLowerCase());
        const matchesCat = !category || p.category === category;
        return matchesQ && matchesCat;
      }),
    [q, category, posts],
  );

  // Reset to page 1 whenever filters change.
  useEffect(() => {
    setPage(1);
  }, [q, category]);

  // Featured post = first item of the unfiltered list (CMS-managed posts
  // are returned newest-first; static fallback is alphabetical so we just
  // pick the head). Featured is hidden when a search/filter is active so
  // the user always sees what they're looking for.
  const featured = filtered.length > 0 && !q && !category ? filtered[0] : null;
  const gridPosts = featured ? filtered.slice(1) : filtered;

  const totalPages = Math.max(1, Math.ceil(gridPosts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pageItems = gridPosts.slice(pageStart, pageStart + PAGE_SIZE);

  return (
    <>
      <SEO
        title="Blog"
        description="Engineering, AI, blockchain and product insights from the Waplia Digital Solutions team."
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-900 to-cyan-900 py-14 text-white sm:py-20 md:py-24">
        <MeshGradient />
        <AuroraBackground variant="section" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <h1 className="bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl md:text-6xl">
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
              All ({posts.length})
            </button>
            {BLOG_CATEGORIES.filter((c) => (categoryCounts.get(c) ?? 0) > 0).map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  category === c
                    ? "bg-white text-slate-900"
                    : "border border-white/30 text-white hover:bg-white/10"
                }`}
              >
                {c} ({categoryCounts.get(c)})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="bg-slate-50 py-12 dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-600 dark:text-fuchsia-300">
              Featured article
            </p>
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid items-stretch overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-fuchsia-500/5 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10 md:grid-cols-2 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400/60 gradient-border"
            >
              {featured.hero && (
                <div className="relative overflow-hidden bg-slate-200 dark:bg-slate-800 md:min-h-[320px]">
                  <img
                    src={featured.hero}
                    alt={featured.title}
                    loading="eager"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-slate-950/40 via-transparent to-fuchsia-500/10" />
                </div>
              )}
              <div className="flex flex-col justify-center p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-fuchsia-200 bg-fuchsia-50 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-fuchsia-700 dark:border-fuchsia-500/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-300">
                    <Tag className="h-3 w-3" aria-hidden /> {featured.category}
                  </span>
                  {isRecent(featured.publishedAt) && (
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      ✨ New
                    </span>
                  )}
                </div>
                <h2 className="mt-4 text-2xl font-bold text-slate-900 transition group-hover:text-cyan-600 dark:text-white md:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-slate-600 dark:text-slate-400">{featured.excerpt}</p>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span>{featured.author ?? "Waplia Team"}</span>
                  {formatDate(featured.publishedAt) && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{formatDate(featured.publishedAt)}</span>
                    </>
                  )}
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-cyan-600 transition group-hover:gap-2 dark:text-cyan-300">
                  Read the full article <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="bg-slate-50 py-12 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          {filtered.length > 0 && (
            <div className="mb-6 flex items-baseline justify-between text-sm text-slate-500 dark:text-slate-400">
              <span>
                Showing {pageItems.length === 0 ? 0 : pageStart + 1}–{pageStart + pageItems.length} of {gridPosts.length}
              </span>
              {totalPages > 1 && <span>Page {safePage} of {totalPages}</span>}
            </div>
          )}
          <div className="grid gap-4 grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {pageItems.map((post, i) => (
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
                        width={640}
                        height={360}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex w-fit items-center gap-1 rounded-full border border-fuchsia-200 bg-fuchsia-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-fuchsia-700 dark:border-fuchsia-500/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-300">
                        <Tag className="h-3 w-3" aria-hidden /> {post.category}
                      </span>
                      {isRecent(post.publishedAt) && (
                        <span className="inline-flex items-center rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          New
                        </span>
                      )}
                      {post.readingMinutes && post.readingMinutes > 0 && (
                        <span className="inline-flex items-center rounded-full bg-cyan-100 px-2 py-0.5 text-[10px] font-semibold text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
                          {post.readingMinutes} min read
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-lg font-semibold text-slate-900 transition group-hover:text-cyan-600 dark:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>{post.author ?? "Waplia Team"}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-cyan-600 transition group-hover:gap-2 dark:text-cyan-300">
                        Read <span aria-hidden>→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full text-center text-slate-500">No posts match your search.</p>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Blog pagination">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                ← Prev
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1)
                .filter((n) => {
                  // Show first, last, current, and one neighbour on each side.
                  if (totalPages <= 7) return true;
                  if (n === 1 || n === totalPages) return true;
                  return Math.abs(n - safePage) <= 1;
                })
                .reduce<number[]>((acc, n) => {
                  if (acc.length > 0 && n - (acc[acc.length - 1] ?? 0) > 1) acc.push(-1);
                  acc.push(n);
                  return acc;
                }, [])
                .map((n, idx) =>
                  n === -1 ? (
                    <span key={`gap-${idx}`} className="px-1 text-slate-400">…</span>
                  ) : (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      className={`min-w-[2.25rem] rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                        n === safePage
                          ? "bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white shadow-md"
                          : "border border-slate-300 text-slate-700 hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {n}
                    </button>
                  ),
                )}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                Next →
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* Footer CTA so a 100+ post archive doesn't dead-end */}
      <section className="bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 px-8 py-12 text-center dark:from-fuchsia-500/10 dark:via-violet-500/10 dark:to-cyan-500/10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">
            Want a deep dive on your own project?
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Tell us what you're building and our team will sketch the architecture, timeline and budget for you in a free 30-minute call.
          </p>
          <GlowButton href="/contact" className="mt-6">Start a project <ArrowRight className="h-4 w-4" /></GlowButton>
        </div>
      </section>
    </>
  );
}
