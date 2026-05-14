import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { getImportedPage } from "@/lib/importedContent";
import { ALL_SERVICES } from "@/data/canonical";

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:slug");
  const slug = params?.slug ?? "";
  const item = ALL_SERVICES.find((s) => s.slug === slug);
  const page = getImportedPage(slug);

  if (!item || !page) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="text-3xl font-bold">Service not found</h1>
        <Link href="/services" className="mt-6 inline-block text-cyan-600 underline">
          Browse all services
        </Link>
      </div>
    );
  }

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
      <ImportedPageBody page={page} kicker="Services" />
    </>
  );
}
