export function RouteSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-20 border-b bg-card flex items-center px-6">
        <div className="h-6 w-32 rounded-md bg-muted animate-pulse" />
        <div className="ml-auto hidden md:flex items-center gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-4 w-20 rounded bg-muted animate-pulse" />
          ))}
        </div>
      </div>

      <section className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl space-y-6">
          <div className="h-4 w-40 rounded bg-muted animate-pulse" />
          <div className="h-14 w-full max-w-3xl rounded-2xl bg-muted animate-pulse" />
          <div className="h-14 w-3/4 rounded-2xl bg-muted animate-pulse" />
          <div className="h-5 w-full max-w-2xl rounded bg-muted/70 animate-pulse" />
          <div className="h-5 w-5/6 max-w-xl rounded bg-muted/70 animate-pulse" />
          <div className="flex gap-4 pt-4">
            <div className="h-14 w-44 rounded-2xl bg-muted animate-pulse" />
            <div className="h-14 w-44 rounded-2xl bg-muted/60 animate-pulse" />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-3xl border bg-card p-8 space-y-4">
              <div className="h-12 w-12 rounded-xl bg-muted animate-pulse" />
              <div className="h-5 w-2/3 rounded bg-muted animate-pulse" />
              <div className="h-4 w-full rounded bg-muted/70 animate-pulse" />
              <div className="h-4 w-5/6 rounded bg-muted/70 animate-pulse" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
