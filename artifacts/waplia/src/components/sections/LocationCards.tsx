import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { OFFICES } from "@/data/companyInfo";

function WorldMapBackdrop() {
  const pins = [
    { x: 720, y: 240, label: "London" },
    { x: 940, y: 330, label: "Dubai" },
    { x: 1010, y: 320, label: "Jaipur" },
    { x: 1180, y: 360, label: "Hong Kong" },
    { x: 320, y: 290, label: "Wyoming" },
  ];
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 600"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18] dark:opacity-25"
    >
      <defs>
        <radialGradient id="wmpin" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.9" />
          <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
        </radialGradient>
        <pattern id="wmdots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="currentColor" />
        </pattern>
        <mask id="wmmask">
          <rect width="1440" height="600" fill="black" />
          <g fill="white">
            <path d="M180 230 q40 -60 130 -55 q70 5 110 55 q40 50 0 90 q-30 30 -90 25 q-90 -8 -150 -50 z" />
            <path d="M380 360 q60 -25 110 -10 q40 12 30 60 q-15 70 -90 90 q-60 12 -90 -25 q-30 -45 40 -115 z" />
            <path d="M640 200 q90 -50 200 -25 q120 25 150 90 q20 50 -40 80 q-90 45 -210 25 q-150 -25 -100 -170 z" />
            <path d="M700 360 q40 -10 80 0 q40 12 30 50 q-15 55 -75 60 q-50 4 -60 -45 q-10 -45 25 -65 z" />
            <path d="M900 280 q90 -40 200 -10 q90 25 130 90 q15 40 -40 70 q-90 45 -200 25 q-150 -25 -90 -175 z" />
            <path d="M1180 420 q40 -10 70 5 q30 15 15 50 q-20 40 -65 35 q-40 -5 -45 -40 q-5 -30 25 -50 z" />
          </g>
        </mask>
      </defs>
      <rect width="1440" height="600" fill="url(#wmdots)" className="text-cyan-500 dark:text-fuchsia-400" mask="url(#wmmask)" />
      {pins.map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r="36" fill="url(#wmpin)" />
          <circle cx={p.x} cy={p.y} r="4" fill="#22d3ee" />
        </g>
      ))}
    </svg>
  );
}

interface Props {
  variant?: "section" | "compact";
  className?: string;
}

const FLAGS: Record<string, string> = {
  IN: "🇮🇳",
  HK: "🇭🇰",
  GB: "🇬🇧",
  US: "🇺🇸",
  AE: "🇦🇪",
};

export function LocationCards({ variant = "section", className = "" }: Props) {
  if (variant === "compact") {
    return (
      <div className={`grid gap-3 grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 ${className}`}>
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
    <section className={`relative overflow-hidden bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20 ${className}`}>
      <WorldMapBackdrop />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">Global Offices</span>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
            Engineering teams across 5 countries
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            From Jaipur to London, Dubai to Hong Kong to Wyoming — we partner with you in your timezone.
          </p>
        </div>
        <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-3 xl:grid-cols-5">
          {OFFICES.map((o, i) => (
            <motion.div
              key={o.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="shine-on-hover group relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 dark:hover:border-cyan-400/60 gradient-border"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-400/20 to-fuchsia-500/20 opacity-0 blur-2xl transition group-hover:opacity-100"
              />
              <div className="mb-3 flex items-center justify-between">
                <span className="text-3xl drop-shadow-sm transition group-hover:-rotate-6 group-hover:scale-110" aria-hidden>{FLAGS[o.countryCode] || "🌐"}</span>
                <span className="rounded-full bg-gradient-to-br from-cyan-50 to-fuchsia-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-700 ring-1 ring-cyan-200/60 dark:from-cyan-500/10 dark:to-fuchsia-500/10 dark:text-cyan-300 dark:ring-cyan-400/20">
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
                <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="focus-glow mt-3 inline-flex rounded text-sm font-semibold text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300">
                  {o.phone}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
