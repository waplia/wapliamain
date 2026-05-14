import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { useImportedPage } from "@/lib/importedContent";
import { INDUSTRIES } from "@/data/canonical";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

export default function IndustryDetail() {
  const [, params] = useRoute("/industries/:slug");
  const slug = params?.slug ?? "";
  const item = INDUSTRIES.find((s) => s.slug === slug);
  const { page, loading } = useImportedPage("industries", slug);

  if (!item) return <Missing href="/industries" label="Browse all industries" />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <Missing href="/industries" label="Browse all industries" />;

  return (
    <>
      <SEO title={item.name} description={page.description} image={page.hero} />
      <ImportedPageBody page={page} kicker="Industries" kickerHref="/industries" />
    </>
  );
}

function Missing({ href, label }: { href: string; label: string }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-bold">Industry not found</h1>
      <Link href={href} className="mt-6 inline-block text-cyan-600 underline">
        {label}
      </Link>
    </div>
  );
}
