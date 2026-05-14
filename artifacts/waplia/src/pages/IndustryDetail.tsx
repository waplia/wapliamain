import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { DetailPageTemplate, type RelatedItem } from "@/components/sections/DetailPageTemplate";
import { useImportedPage } from "@/lib/importedContent";
import { INDUSTRIES, ALL_SERVICES } from "@/data/canonical";
import { getEnrichment } from "@/data/pageEnrichments";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

const SERVICE_PICKS = [
  "web-development-services",
  "mobile-application-development",
  "custom-software-development",
  "ai-development",
  "ui-ux-design-services",
  "digital-marketing-services",
];

export default function IndustryDetail() {
  const [, params] = useRoute("/industries/:slug");
  const slug = params?.slug ?? "";
  const item = INDUSTRIES.find((s) => s.slug === slug);
  const { page, loading } = useImportedPage("industries", slug);

  if (!item) return <Missing />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <Missing />;

  const related: RelatedItem[] = INDUSTRIES
    .filter((i) => i.slug !== slug)
    .slice(0, 6)
    .map((i) => ({ slug: i.slug, name: i.name, href: `/industries/${i.slug}` }));
  const useCases: RelatedItem[] = SERVICE_PICKS
    .map((s) => ALL_SERVICES.find((x) => x.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
    .map((s) => ({
      slug: s.slug,
      name: s.name,
      href: `/services/${s.slug}`,
      blurb: `Bring ${s.name.toLowerCase()} to ${item.name.toLowerCase()}.`,
    }));

  return (
    <>
      <SEO title={item.name} description={page.description} image={page.hero} />
      <DetailPageTemplate
        page={page}
        kicker="Industries"
        kickerHref="/industries"
        faqPlacement={`industry:${slug}`}
        ctaLabel={`Discuss ${item.name}`}
        related={related}
        relatedHeading="Other industries we serve"
        useCases={useCases}
        useCasesHeading={`Services tailored for ${item.name}`}
        enrichment={getEnrichment("industry", slug)}
      />
    </>
  );
}

function Missing() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-bold">Industry not found</h1>
      <Link href="/industries" className="mt-6 inline-block text-cyan-600 underline">
        Browse all industries
      </Link>
    </div>
  );
}
