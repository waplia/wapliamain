import { useRoute, Link } from "wouter";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { useImportedPage } from "@/lib/importedContent";
import { BLOG_POSTS } from "@/data/blogIndex";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";
import { renderMarkdown } from "@/admin/MarkdownEditor";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";
import { FloatingShape } from "@/components/visuals/FloatingShape";

type LiveBlog = { slug: string; title: string; excerpt: string; content: string; coverImage?: string };

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug ?? "";
  const fallback = BLOG_POSTS.find((p) => p.slug === slug);
  const { page, loading } = useImportedPage("blog", slug);
  const [live, setLive] = useState<LiveBlog | null | undefined>(undefined);
  // Try the CMS first; if the post exists in the DB we use it, otherwise we
  // fall back to the bundled imported content so the public site never
  // regresses if the API is down.
  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    // Forward `?preview=<token>` so editors can view unpublished /
    // future-scheduled posts. The site-config endpoint accepts the
    // preview token and returns the draft row. Public visitors without
    // a valid token still get the published-only behavior.
    const previewToken = typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("preview")
      : null;
    const url = previewToken
      ? `${import.meta.env.BASE_URL}api/site-config/blogs/${encodeURIComponent(slug)}?preview=${encodeURIComponent(previewToken)}`
      : `${import.meta.env.BASE_URL}api/blogs/${encodeURIComponent(slug)}`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { blog: LiveBlog }) => { if (!cancelled) setLive(data.blog || null); })
      .catch(() => { if (!cancelled) setLive(null); });
    return () => { cancelled = true; };
  }, [slug]);

  const post = live
    ? { slug: live.slug, title: live.title, excerpt: live.excerpt, hero: live.coverImage }
    : fallback;
  if (!post && live === undefined) return <RouteSkeleton />;
  if (!post) return <Missing />;
  if (!live && loading) return <RouteSkeleton />;
  if (!live && !page) return <Missing />;

  // Pick 3 related posts based on shared significant words in the title.
  const stop = new Set(["the", "a", "and", "for", "to", "of", "in", "on", "with", "guide", "complete"]);
  const titleWords = new Set(
    post.title.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !stop.has(w)),
  );
  const related = BLOG_POSTS
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      const words = p.title.toLowerCase().split(/\W+/);
      const score = words.reduce((s, w) => s + (titleWords.has(w) ? 1 : 0), 0);
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.p);

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        image={live?.coverImage ?? page?.hero}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: live?.coverImage ?? page?.hero,
          author: {
            "@type": "Organization",
            name: "Waplia Digital Solutions",
          },
          publisher: {
            "@type": "Organization",
            name: "Waplia Digital Solutions",
            logo: {
              "@type": "ImageObject",
              url: "https://waplia.com/favicon.svg",
            },
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `https://waplia.com/blog/${post.slug}`,
          },
        }}
      />
      {live ? (
        <>
          <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-20 text-white md:py-24">
            <MeshGradient />
            <AuroraBackground variant="section" />
            <FloatingShape className="-left-20 top-10 h-72 w-72 opacity-25" gradient="from-fuchsia-500/40 to-transparent" />
            <FloatingShape className="-right-20 bottom-0 h-80 w-80 opacity-20" gradient="from-cyan-500/40 to-transparent" />
            <div className="relative mx-auto max-w-3xl px-6">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300 backdrop-blur"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <Link href="/blog" className="hover:text-cyan-200">Insights</Link>
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="mt-6 bg-gradient-to-br from-white via-fuchsia-100 to-cyan-200 bg-clip-text text-4xl font-bold leading-tight text-transparent md:text-5xl"
              >
                {live.title}
              </motion.h1>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                style={{ transformOrigin: "left" }}
                className="mt-5 block h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400"
              />
              {live.excerpt && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="mt-6 text-lg leading-relaxed text-slate-300"
                >
                  {live.excerpt}
                </motion.p>
              )}
            </div>
          </section>
          <article className="mx-auto max-w-3xl px-6 py-16 prose prose-slate dark:prose-invert">
            {live.coverImage && (
              <motion.img
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                src={live.coverImage}
                alt={live.title}
                className="rounded-2xl shadow-2xl shadow-fuchsia-500/10 ring-1 ring-slate-200 dark:ring-slate-800"
              />
            )}
            <div dangerouslySetInnerHTML={{ __html: renderMarkdown(live.content || "") }} />
          </article>
        </>
      ) : (
        page && <ImportedPageBody page={page} kicker="Blog" kickerHref="/blog" ctaLabel="Discuss your project" />
      )}

      {related.length > 0 && (
        <section className="bg-slate-50 py-16 dark:bg-slate-900">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">Related posts</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-cyan-400/60 gradient-border"
                >
                  {r.hero && (
                    <div className="relative overflow-hidden">
                      <img
                        src={r.hero}
                        alt={r.title}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="line-clamp-2 text-base font-semibold transition group-hover:text-cyan-600 dark:text-white">{r.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{r.excerpt}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 transition group-hover:gap-2 dark:text-cyan-300">
                      Continue reading <span aria-hidden>→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Missing() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-bold">Post not found</h1>
      <Link href="/blog" className="mt-6 inline-block text-cyan-600 underline">
        Back to blog
      </Link>
    </div>
  );
}
