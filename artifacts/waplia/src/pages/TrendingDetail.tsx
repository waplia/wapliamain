import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { useImportedPage } from "@/lib/importedContent";
import { TRENDING_SOLUTIONS } from "@/data/canonical";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

export default function TrendingDetail() {
  const [, params] = useRoute("/trending-solutions/:slug");
  const slug = params?.slug ?? "";
  const item = TRENDING_SOLUTIONS.find((s) => s.slug === slug);
  const { page, loading } = useImportedPage(["trending", "services"], slug);

  if (!item) return <Missing />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <Missing />;

  return (
    <>
      <SEO title={item.name} description={page.description} image={page.hero} />
      <ImportedPageBody page={page} kicker="Trending Solutions" kickerHref="/trending-solutions" />
    </>
  );
}

function Missing() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-bold">Solution not found</h1>
      <Link href="/trending-solutions" className="mt-6 inline-block text-cyan-600 underline">
        Browse all trending solutions
      </Link>
    </div>
  );
}
