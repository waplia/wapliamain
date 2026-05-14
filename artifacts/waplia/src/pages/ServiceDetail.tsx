import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { useImportedPage } from "@/lib/importedContent";
import { ALL_SERVICES } from "@/data/canonical";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:slug");
  const slug = params?.slug ?? "";
  const item = ALL_SERVICES.find((s) => s.slug === slug);
  const { page, loading } = useImportedPage("services", slug);

  if (!item) return <NotInList type="Service" backHref="/services" backLabel="Browse all services" />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <NotInList type="Service" backHref="/services" backLabel="Browse all services" />;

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
      <ImportedPageBody page={page} kicker="Services" kickerHref="/services" />
    </>
  );
}

function NotInList({ type, backHref, backLabel }: { type: string; backHref: string; backLabel: string }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-bold">{type} not found</h1>
      <Link href={backHref} className="mt-6 inline-block text-cyan-600 underline">
        {backLabel}
      </Link>
    </div>
  );
}
