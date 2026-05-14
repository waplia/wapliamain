import { MapPin } from "lucide-react";
import { OFFICES } from "@/data/companyInfo";

interface Props {
  variant?: "section" | "compact";
  className?: string;
}

const FLAGS: Record<string, string> = {
  IN: "🇮🇳",
  HK: "🇭🇰",
  GB: "🇬🇧",
  US: "🇺🇸",
};

export function LocationCards({ variant = "section", className = "" }: Props) {
  if (variant === "compact") {
    return (
      <div className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
        {OFFICES.map((o) => (
          <div
            key={o.key}
            className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-xs text-slate-300"
          >
            <div className="mb-1 flex items-center gap-2">
              <span aria-hidden>{FLAGS[o.countryCode] || "🌐"}</span>
              <span className="font-semibold text-white">{o.city}</span>
              <span className="text-[10px] uppercase tracking-wider text-cyan-400">{o.type}</span>
            </div>
            <p className="leading-snug text-slate-400">{o.full}</p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <section className={`bg-white py-20 dark:bg-slate-950 ${className}`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">Global Offices</span>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
            Engineering teams across 4 countries
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            From Jaipur to London, Hong Kong to Wyoming — we partner with you in your timezone.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICES.map((o) => (
            <div
              key={o.key}
              className="group rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-slate-800 dark:from-slate-900 dark:to-slate-950"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-3xl" aria-hidden>{FLAGS[o.countryCode] || "🌐"}</span>
                <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
                  {o.type}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{o.city}</h3>
              <p className="text-sm font-medium text-slate-500">{o.country}</p>
              <div className="mt-4 flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                <span className="leading-relaxed">{o.full}</span>
              </div>
              {o.phone && (
                <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="mt-3 block text-sm font-semibold text-cyan-600 hover:text-cyan-700">
                  {o.phone}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
