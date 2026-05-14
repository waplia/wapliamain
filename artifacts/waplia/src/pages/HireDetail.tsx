import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { DetailPageTemplate, type RelatedItem } from "@/components/sections/DetailPageTemplate";
import { useImportedPage } from "@/lib/importedContent";
import { HIRE_DEVELOPERS } from "@/data/canonical";
import { getEnrichment } from "@/data/pageEnrichments";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

export default function HireDetail() {
  const [, params] = useRoute("/hire/:slug");
  const slug = params?.slug ?? "";
  const item = HIRE_DEVELOPERS.find((s) => s.slug === slug);
  const { page, loading } = useImportedPage("hire", slug);

  if (!item) return <Missing />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <Missing />;

  const idx = HIRE_DEVELOPERS.findIndex((s) => s.slug === slug);
  const related: RelatedItem[] = HIRE_DEVELOPERS
    .filter((_, i) => i !== idx)
    .slice(0, 6)
    .map((s) => ({ slug: s.slug, name: s.name, href: `/hire/${s.slug}` }));

  return (
    <>
      <SEO title={item.name} description={page.description} image={page.hero} />
      <DetailPageTemplate
        page={page}
        kicker="Hire Developers"
        kickerHref="/hire-developers"
        faqPlacement={`hire:${slug}`}
        ctaLabel={`Hire ${item.name}`}
        related={related}
        relatedHeading="Other developers you can hire"
        enrichment={getEnrichment("hire", slug)}
      />
    </>
  );
}

function Missing() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-bold">Hire page not found</h1>
      <Link href="/hire-developers" className="mt-6 inline-block text-cyan-600 underline">
        See all hiring options
      </Link>
    </div>
  );
}
