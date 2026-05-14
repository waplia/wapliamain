import { useRoute, Link } from "wouter";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, User, Twitter, Linkedin, Link2, ArrowRight, Calendar, Tag } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { COMPANY } from "@/data/companyInfo";
import { SEO } from "@/components/SEO";
import { useImportedPage, type ImportedPage } from "@/lib/importedContent";
import { BLOG_POSTS } from "@/data/blogIndex";
import { categoryForBlogSlug } from "@/data/blogCategoryMap";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";
import { renderMarkdown } from "@/admin/MarkdownEditor";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";
import { FloatingShape } from "@/components/visuals/FloatingShape";
import { GlowButton } from "@/components/visuals/GlowButton";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractToc(html: string): { id: string; text: string }[] {
  const toc: { id: string; text: string }[] = [];
  const re = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    const text = m[1].replace(/<[^>]+>/g, "").trim();
    if (!text) continue;
    toc.push({ id: slugifyHeading(text), text });
  }
  return toc;
}

function injectHeadingIds(html: string): string {
  return html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (_full, attrs: string | undefined, inner: string) => {
    const id = slugifyHeading(inner.replace(/<[^>]+>/g, ""));
    return `<h2 id="${id}"${attrs ?? ""}>${inner}</h2>`;
  });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Build a single HTML doc from an imported page's intro/sections so the
// imported fallback gets the same TOC + share + CTA treatment as live CMS
// posts. Adds in-body imagery, a key-takeaway callout, a styled pull-quote
// and a "pro tip" so the prose has clear visual rhythm. Also dedupes
// paragraphs that repeat verbatim across sections — the imported scraper
// produced a lot of that and it looks like padding without dedup.
function importedToHtml(page: ImportedPage): string {
  const parts: string[] = [];
  const seenParas = new Set<string>();
  const pushPara = (p: string) => {
    const key = p.trim().toLowerCase();
    if (!key || seenParas.has(key)) return;
    seenParas.add(key);
    parts.push(`<p>${escapeHtml(p)}</p>`);
  };

  // Intro: first paragraph is rendered in the hero; the rest opens the body.
  page.intro.slice(1).forEach(pushPara);

  // Key-takeaway callout summarises the article. Built from the first
  // sentence of the second intro paragraph when available, otherwise from
  // the article description.
  const takeawaySource =
    page.intro[1] || page.intro[0] || page.description || "";
  const firstSentence = takeawaySource.split(/(?<=[.!?])\s+/)[0] || takeawaySource;
  if (firstSentence) {
    parts.push(
      `<aside class="blog-callout"><span class="blog-callout__label">✨ Key takeaway</span><p>${escapeHtml(
        firstSentence,
      )}</p></aside>`,
    );
  }

  // Pre-compute which section index gets which image. We always try to
  // surface at least one in-body image — the hero — after the first
  // section heading. Editors can override via page.sectionImages or
  // section.image.
  const sectionImageFor = (i: number, s: ImportedPage["sections"][number]): string | undefined => {
    const explicit = page.sectionImages?.[String(i)] || s.image;
    if (explicit) return explicit;
    if (i === 0 && page.hero) return page.hero;
    return undefined;
  };

  page.sections.forEach((s, i) => {
    if (s.heading) parts.push(`<h2>${escapeHtml(s.heading)}</h2>`);
    const img = sectionImageFor(i, s);
    if (img) {
      parts.push(
        `<figure><img src="${img}" alt="${escapeHtml(s.heading || page.title)}" loading="lazy" width="1280" height="720" referrerpolicy="no-referrer" /><figcaption>${escapeHtml(s.heading || page.title)}</figcaption></figure>`,
      );
    }
    const sectionParas: string[] = [];
    s.paragraphs.forEach((p) => {
      const key = p.trim().toLowerCase();
      if (!key || seenParas.has(key)) return;
      seenParas.add(key);
      sectionParas.push(`<p>${escapeHtml(p)}</p>`);
    });
    parts.push(...sectionParas);

    // After the FIRST real content section, drop a styled pull-quote
    // using the article's first intro paragraph — this gives the long
    // body a visual breakpoint.
    if (i === 0 && page.intro[0]) {
      parts.push(`<blockquote>${escapeHtml(page.intro[0])}</blockquote>`);
    }
    // Mid-way through the article, a "Pro tip" callout breaks up the
    // prose without inventing any new facts.
    const midIdx = Math.floor(page.sections.length / 2);
    if (i === midIdx && page.sections.length > 3) {
      const tip = page.intro[2] || page.intro[1] || page.description;
      if (tip) {
        parts.push(
          `<aside class="blog-callout blog-callout--pro"><span class="blog-callout__label">💡 Pro tip</span><p>${escapeHtml(
            tip,
          )}</p></aside>`,
        );
      }
    }
    if (s.items && s.items.length > 0) {
      parts.push(
        `<ul>${s.items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ul>`,
      );
    }
    // Soft divider between sections.
    if (i < page.sections.length - 1) {
      parts.push(`<hr class="blog-divider" />`);
    }
  });
  return parts.join("\n");
}

type LiveBlog = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category?: string;
  author?: string;
  publishedAt?: string;
  tags?: string[] | null;
};

function formatDate(iso?: string): string | undefined {
  if (!iso) return undefined;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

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
    const previewToken = typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("preview")
      : null;
    const url = previewToken
      ? `${import.meta.env.BASE_URL}api/site-config/blogs/${encodeURIComponent(slug)}?preview=${encodeURIComponent(previewToken)}`
      : `${import.meta.env.BASE_URL}api/blogs/${encodeURIComponent(slug)}`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { blog: LiveBlog }) => {
        if (cancelled) return;
        // Treat a CMS row with no real body as "not live" so we fall back
        // to the bundled imported content. The DB was seeded with empty
        // stubs for every imported post; without this guard the public
        // pages would render an empty article body.
        const b = data.blog;
        if (!b || !b.content || b.content.replace(/\s+/g, "").length < 20) {
          setLive(null);
          return;
        }
        setLive(b);
      })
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

  // Resolve display metadata. For live CMS posts we use whatever is set;
  // for the bundled fallback we use the curated category map and never
  // invent a publish date.
  const category = live?.category || categoryForBlogSlug(post.slug, post.title);
  const author = live?.author || "Waplia Team";
  const publishedDisplay = formatDate(live?.publishedAt);

  // Unified body data — works for both live and imported.
  const bodyData: BlogBodyData | null = live
    ? {
        slug: live.slug,
        title: live.title,
        coverImage: live.coverImage,
        contentHtml: renderMarkdown(live.content || ""),
        wordCountSource: live.content || "",
        category,
        author,
        publishedDisplay,
      }
    : page
      ? {
          slug: post.slug,
          title: post.title,
          coverImage: page.hero,
          contentHtml: importedToHtml(page),
          wordCountSource: [
            ...page.intro,
            ...page.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...s.items]),
          ].join(" "),
          faqs: page.faqs,
          category,
          author,
          publishedDisplay,
        }
      : null;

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

  const heroImage = live?.coverImage ?? page?.hero;
  const heroIntro = live?.excerpt || page?.intro?.[0] || post.excerpt;

  // FAQPage JSON-LD for imported posts that ship FAQs — preserved from the
  // original ImportedPageBody behaviour so SEO doesn't regress.
  const faqLd =
    !live && page && page.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        image={heroImage}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: heroImage,
          author: live?.author
            ? { "@type": "Person", name: live.author }
            : { "@type": "Organization", name: "Waplia Digital Solutions" },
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
          articleSection: category,
          ...(live?.publishedAt
            ? { datePublished: live.publishedAt, dateModified: live.publishedAt }
            : {}),
        }}
      />
      {faqLd && (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
        </Helmet>
      )}

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-14 text-white sm:py-20 md:py-24">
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
            <Link href="/blog" className="hover:text-cyan-200">Blog</Link>
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-5 bg-gradient-to-br from-white via-fuchsia-100 to-cyan-200 bg-clip-text text-3xl font-bold leading-tight text-transparent sm:mt-6 sm:text-4xl md:text-5xl"
          >
            {post.title}
          </motion.h1>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            style={{ transformOrigin: "left" }}
            className="mt-5 block h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400"
          />
          {heroIntro && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-6 text-lg leading-relaxed text-slate-300"
            >
              {heroIntro}
            </motion.p>
          )}
        </div>
      </section>

      {bodyData && <BlogArticleBody data={bodyData} />}

      {related.length > 0 && (
        <section className="bg-slate-50 py-16 dark:bg-slate-900">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">Related posts</h2>
            <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-6 lg:grid-cols-3">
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
                        width={640}
                        height={360}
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

type BlogBodyData = {
  slug: string;
  title: string;
  coverImage?: string;
  contentHtml: string;
  // Plain-text source used to compute the "X min read" badge.
  wordCountSource: string;
  faqs?: Array<{ question: string; answer: string }>;
  category?: string;
  author?: string;
  // Pre-formatted human-readable date string ("Mar 14, 2026") or undefined
  // when there's no real publish date for the post.
  publishedDisplay?: string;
};

function BlogArticleBody({ data }: { data: BlogBodyData }) {
  const reduce = useReducedMotion();
  const toc = useMemo(() => extractToc(data.contentHtml), [data.contentHtml]);
  const htmlWithIds = useMemo(() => injectHeadingIds(data.contentHtml), [data.contentHtml]);
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : `https://waplia.com/blog/${data.slug}`;
  const shareTitle = encodeURIComponent(data.title);
  const shareUrl = encodeURIComponent(url);
  const readMinutes = Math.max(
    1,
    Math.round(data.wordCountSource.replace(/<[^>]+>/g, "").split(/\s+/).filter(Boolean).length / 220),
  );

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <article className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_220px]">
        <div className="prose prose-slate dark:prose-invert blog-prose max-w-none">
          <div className="not-prose mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
            {data.category && (
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-200 bg-fuchsia-50 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-fuchsia-700 transition hover:border-fuchsia-400 dark:border-fuchsia-500/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-300"
              >
                <Tag className="h-3 w-3" aria-hidden />
                {data.category}
              </Link>
            )}
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" aria-hidden /> {data.author ?? "Waplia Team"}
            </span>
            {data.publishedDisplay && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden /> {data.publishedDisplay}
              </span>
            )}
            <span className="rounded-full bg-cyan-100 px-3 py-0.5 text-xs font-semibold text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
              {readMinutes} min read
            </span>
          </div>
          {data.coverImage && (
            <motion.img
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={reduce ? { duration: 0 } : { duration: 0.5 }}
              src={data.coverImage}
              alt={data.title}
              loading="lazy"
              width={1280}
              height={720}
              className="rounded-2xl shadow-2xl shadow-fuchsia-500/10 ring-1 ring-slate-200 dark:ring-slate-800"
            />
          )}
          <div dangerouslySetInnerHTML={{ __html: htmlWithIds }} />

          {/* Inline CTA */}
          <aside className="not-prose mt-12 rounded-2xl border border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 dark:border-fuchsia-500/30 dark:from-fuchsia-500/10 dark:via-violet-500/10 dark:to-cyan-500/10">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Have a project like this?</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Our team has been building digital products across {COMPANY.countriesServed}+ countries since 2014. Let’s scope yours in a free 30-minute call.
            </p>
            <GlowButton href="/contact" className="mt-4">
              Start a project <ArrowRight className="h-4 w-4" />
            </GlowButton>
          </aside>

          {/* FAQs (imported posts only — live CMS posts embed FAQs in content) */}
          {data.faqs && data.faqs.length > 0 && (
            <section className="not-prose mt-12">
              <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">Frequently asked questions</h2>
              <div className="space-y-3">
                {data.faqs.map((f, i) => (
                  <details
                    key={i}
                    className="group rounded-xl border border-slate-200 bg-slate-50 p-5 open:bg-white dark:border-slate-800 dark:bg-slate-900"
                  >
                    <summary className="cursor-pointer text-base font-semibold text-slate-900 dark:text-white">
                      {f.question}
                    </summary>
                    <p className="mt-3 text-slate-700 dark:text-slate-300">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Share */}
          <div className="not-prose mt-10 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Share</span>
            <a
              href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X (Twitter)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-300"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={copyLink}
              aria-label="Copy link"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-300"
            >
              <Link2 className="h-3.5 w-3.5" />
              {copied ? "Copied!" : "Copy link"}
            </button>
          </div>
        </div>

        {/* TOC */}
        {toc.length > 1 && (
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white/60 p-5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">On this page</p>
              <ul className="mt-3 space-y-2 text-sm">
                {toc.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="block leading-snug text-slate-600 transition hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </article>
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
