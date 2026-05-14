import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { DetailPageTemplate, type RelatedItem } from "@/components/sections/DetailPageTemplate";
import { useImportedPage } from "@/lib/importedContent";
import { ALL_SERVICES, INDUSTRIES } from "@/data/canonical";
import { getEnrichment } from "@/data/pageEnrichments";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:slug");
  const slug = params?.slug ?? "";
  const item = ALL_SERVICES.find((s) => s.slug === slug);
  const { page, loading } = useImportedPage("services", slug);

  if (!item) return <NotInList />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <NotInList />;

  // Related = other services (deterministic — pick neighbours), Use cases = industries
  const idx = ALL_SERVICES.findIndex((s) => s.slug === slug);
  const related: RelatedItem[] = ALL_SERVICES
    .filter((_, i) => i !== idx)
    .slice(Math.max(0, idx - 3), Math.max(0, idx - 3) + 6)
    .map((s) => ({ slug: s.slug, name: s.name, href: `/services/${s.slug}` }));
  const useCases: RelatedItem[] = INDUSTRIES.slice(0, 6).map((i) => ({
    slug: i.slug,
    name: i.name,
    href: `/industries/${i.slug}`,
    blurb: `Apply ${item.name.toLowerCase()} to ${i.name.toLowerCase()}.`,
  }));

  return (
    <>
      <SEO
        title={item.name}
        description={page.description || `${item.name} services by Waplia Digital Solutions.`}
        image={page.hero}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: item.name,
          description: page.description,
          provider: { "@type": "Organization", name: "Waplia Digital Solutions" },
        }}
      />
      <DetailPageTemplate
        page={page}
        kicker="Services"
        kickerHref="/services"
        faqPlacement={`service:${slug}`}
        ctaLabel={`Get a quote for ${item.name}`}
        related={related}
        relatedHeading="Other services you may need"
        useCases={useCases}
        useCasesHeading={`Industries we serve with ${item.name}`}
        enrichment={getEnrichment("service", slug)}
      />
    </>
  );
}

function NotInList() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-bold">Service not found</h1>
      <Link href="/services" className="mt-6 inline-block text-cyan-600 underline">
        Browse all services
      </Link>
    </div>
  );
}
