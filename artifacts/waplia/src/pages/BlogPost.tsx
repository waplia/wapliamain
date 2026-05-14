import { useRoute, Link } from "wouter";
import { useEffect, useState } from "react";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { useImportedPage } from "@/lib/importedContent";
import { BLOG_POSTS } from "@/data/blogIndex";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";
import { renderMarkdown } from "@/admin/MarkdownEditor";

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
        <article className="mx-auto max-w-3xl px-6 py-16 prose prose-slate dark:prose-invert">
          <p className="text-sm uppercase tracking-wider text-cyan-600">
            <Link href="/blog">Blog</Link>
          </p>
          <h1>{live.title}</h1>
          {live.coverImage && (
            <img src={live.coverImage} alt={live.title} className="rounded-2xl" />
          )}
          <div dangerouslySetInnerHTML={{ __html: renderMarkdown(live.content || "") }} />
        </article>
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
                  className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950"
                >
                  {r.hero && (
                    <img
                      src={r.hero}
                      alt={r.title}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover transition group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="p-5">
                    <h3 className="line-clamp-2 text-base font-semibold group-hover:text-cyan-600">{r.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{r.excerpt}</p>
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
