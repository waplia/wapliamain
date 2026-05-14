import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { DetailPageTemplate, type RelatedItem } from "@/components/sections/DetailPageTemplate";
import { useImportedPage } from "@/lib/importedContent";
import { PORTFOLIO } from "@/data/canonical";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

export default function PortfolioDetail() {
  const [, params] = useRoute("/portfolio/:slug");
  const slug = params?.slug ?? "";
  const item = PORTFOLIO.find((p) => p.slug === slug);
  const { page, loading } = useImportedPage("portfolio", item?.importedSlug ?? "");

  if (!item) return <Missing />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <Missing />;

  const idx = PORTFOLIO.findIndex((p) => p.slug === slug);
  const related: RelatedItem[] = PORTFOLIO
    .filter((_, i) => i !== idx)
    .slice(0, 6)
    .map((p) => ({ slug: p.slug, name: p.name, href: `/portfolio/${p.slug}` }));

  return (
    <>
      <SEO title={item.name} description={page.description} image={page.hero} />
      <DetailPageTemplate
        page={page}
        kicker="Portfolio"
        kickerHref="/portfolio"
        ctaLabel="Discuss a similar project"
        related={related}
        relatedHeading="More from our portfolio"
      />
    </>
  );
}

function Missing() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-bold">Project not found</h1>
      <Link href="/portfolio" className="mt-6 inline-block text-cyan-600 underline">
        Back to portfolio
      </Link>
    </div>
  );
}
