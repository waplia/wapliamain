import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { useImportedPage } from "@/lib/importedContent";
import { BLOG_POSTS } from "@/data/blogIndex";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug ?? "";
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const { page, loading } = useImportedPage("blog", slug);

  if (!post) return <Missing />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <Missing />;

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        image={page.hero}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: page.hero,
          author: { "@type": "Organization", name: "Waplia Digital Solutions" },
        }}
      />
      <ImportedPageBody page={page} kicker="Blog" kickerHref="/blog" ctaLabel="Discuss your project" />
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
