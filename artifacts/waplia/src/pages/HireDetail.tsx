import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { useImportedPage } from "@/lib/importedContent";
import { HIRE_DEVELOPERS } from "@/data/canonical";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";

export default function HireDetail() {
  const [, params] = useRoute("/hire/:slug");
  const slug = params?.slug ?? "";
  const item = HIRE_DEVELOPERS.find((s) => s.slug === slug);
  const { page, loading } = useImportedPage("hire", slug);

  if (!item) return <Missing />;
  if (loading) return <RouteSkeleton />;
  if (!page) return <Missing />;

  return (
    <>
      <SEO title={item.name} description={page.description} image={page.hero} />
      <ImportedPageBody page={page} kicker="Hire Developers" kickerHref="/hire-developers" ctaLabel="Hire developers" />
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
