import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { DetailPageTemplate, type RelatedItem } from "@/components/sections/DetailPageTemplate";
import { useImportedPage } from "@/lib/importedContent";
import { TRENDING_SOLUTIONS } from "@/data/canonical";
import { getEnrichment } from "@/data/pageEnrichments";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

export default function TrendingDetail() {
  const [, params] = useRoute("/trending-solutions/:slug");
  const slug = params?.slug ?? "";
  const item = TRENDING_SOLUTIONS.find((s) => s.slug === slug);
  const { page, loading } = useImportedPage(["trending", "services"], slug);

  if (!item) return <Missing />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <Missing />;

  const idx = TRENDING_SOLUTIONS.findIndex((s) => s.slug === slug);
  const related: RelatedItem[] = TRENDING_SOLUTIONS
    .filter((_, i) => i !== idx)
    .slice(Math.max(0, idx - 3), Math.max(0, idx - 3) + 6)
    .map((s) => ({ slug: s.slug, name: s.name, href: `/trending-solutions/${s.slug}` }));

  return (
    <>
      <SEO title={item.name} description={page.description} image={page.hero} />
      <DetailPageTemplate
        page={page}
        kicker="Trending Solutions"
        kickerHref="/trending-solutions"
        faqPlacement={`trending:${slug}`}
        ctaLabel={`Build ${item.name}`}
        related={related}
        relatedHeading="More trending solutions"
        enrichment={getEnrichment("trending", slug)}
      />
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
