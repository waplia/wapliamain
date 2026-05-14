import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { getImportedPage } from "@/lib/importedContent";
import { BLOG_POSTS } from "@/data/blogIndex";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug ?? "";
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const page = getImportedPage(slug);

  if (!post || !page) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="text-3xl font-bold">Post not found</h1>
        <Link href="/blog" className="mt-6 inline-block text-cyan-600 underline">
          Back to blog
        </Link>
      </div>
    );
  }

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
      <ImportedPageBody page={page} kicker="Blog" ctaLabel="Discuss your project" />
    </>
  );
}
