import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { getImportedPage } from "@/lib/importedContent";
import { TRENDING_SOLUTIONS } from "@/data/canonical";

export default function TrendingDetail() {
  const [, params] = useRoute("/trending-solutions/:slug");
  const slug = params?.slug ?? "";
  const item = TRENDING_SOLUTIONS.find((s) => s.slug === slug);
  const page = getImportedPage(slug);

  if (!item || !page) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="text-3xl font-bold">Solution not found</h1>
        <Link href="/trending-solutions" className="mt-6 inline-block text-cyan-600 underline">
          Browse all trending solutions
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={item.name} description={page.description} image={page.hero} />
      <ImportedPageBody page={page} kicker="Trending Solutions" />
    </>
  );
}
