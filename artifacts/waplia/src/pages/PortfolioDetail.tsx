import { useRoute, Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ImportedPageBody } from "@/components/ImportedPageBody";
import { PORTFOLIO } from "@/data/canonical";
import { getImportedPage } from "@/lib/importedContent";

export default function PortfolioDetail() {
  const [, params] = useRoute("/portfolio/:slug");
  const slug = params?.slug ?? "";
  const item = PORTFOLIO.find((p) => p.slug === slug);
  const page = item ? getImportedPage(item.importedSlug) : undefined;

  if (!item || !page) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="text-3xl font-bold">Project not found</h1>
        <Link href="/portfolio" className="mt-6 inline-block text-cyan-600 underline">
          Back to portfolio
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={item.name} description={page.description} image={page.hero} />
      <ImportedPageBody page={page} kicker="Portfolio" />
    </>
  );
}
