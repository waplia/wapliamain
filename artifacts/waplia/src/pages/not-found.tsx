import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";

export default function NotFound() {
  return (
    <Layout>
      <SEO title="Page not found" description="The page you're looking for doesn't exist." />
      <section className="min-h-[70vh] flex items-center justify-center px-4 py-32">
        <div className="max-w-xl text-center">
          <div className="text-sm font-mono text-muted-foreground mb-4">ERROR 404</div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            We couldn't find that page.
          </h1>
          <p className="text-muted-foreground text-lg mb-10">
            The link may be broken, or the page may have moved. Let's get you back on track.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link href="/">
              <Button size="lg">Back to home</Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">Contact us</Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
