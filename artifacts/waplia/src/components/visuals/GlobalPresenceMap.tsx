import { motion, useReducedMotion } from "framer-motion";

export interface PresencePoint {
  /** 0-100 percentage from left on a flat world map. */
  x: number;
  /** 0-100 percentage from top. */
  y: number;
  label: string;
  type?: "HQ" | "Branch" | "Coverage";
}

interface Props {
  points: PresencePoint[];
  heading?: string;
  kicker?: string;
  caption?: string;
  variant?: "light" | "dark";
}

// Simple SVG continent silhouette — not pixel-accurate, decorative only.
const CONTINENTS_PATH =
  "M58,90 L120,60 L200,55 L260,75 L320,55 L360,70 L420,55 L470,70 L530,80 L580,75 L640,90 L700,100 L740,130 L720,150 L680,140 L620,145 L580,160 L540,150 L500,170 L460,160 L420,150 L380,170 L340,160 L300,175 L260,165 L220,180 L180,160 L140,175 L100,160 L70,140 Z";

export function GlobalPresenceMap({
  points,
  heading = "Delivering across the globe",
  kicker = "Global presence",
  caption,
  variant = "dark",
}: Props) {
  const reduce = useReducedMotion();
  const dark = variant === "dark";
  if (!points || points.length === 0) return null;
  return (
    <section className={`relative overflow-hidden py-20 ${dark ? "bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 text-white" : "bg-white text-slate-900 dark:bg-slate-950 dark:text-white"}`}>
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className={`text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-cyan-300" : "text-cyan-600"}`}>{kicker}</span>
          <h2 className={`mt-2 text-3xl font-bold md:text-4xl`}>{heading}</h2>
          {caption && <p className={`mt-4 text-sm leading-relaxed ${dark ? "text-slate-300" : "text-slate-600 dark:text-slate-300"}`}>{caption}</p>}
        </div>
        <div className="mt-10 relative aspect-[800/360] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur dark:bg-slate-950/40">
          <svg viewBox="0 0 800 360" className="h-full w-full">
            <defs>
              <linearGradient id="gpm-fill" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#22d3ee" stopOpacity="0.3" />
                <stop offset="1" stopColor="#e879f9" stopOpacity="0.3" />
              </linearGradient>
              <radialGradient id="gpm-dot">
                <stop offset="0" stopColor="#22d3ee" />
                <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* dotted grid */}
            {Array.from({ length: 20 }).map((_, r) =>
              Array.from({ length: 40 }).map((__, c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={c * 20 + 10}
                  cy={r * 18 + 10}
                  r={0.8}
                  fill={dark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)"}
                />
              )),
            )}
            <path d={CONTINENTS_PATH} fill="url(#gpm-fill)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            {points.map((p, i) => {
              const cx = (p.x / 100) * 800;
              const cy = (p.y / 100) * 360;
              return (
                <g key={i}>
                  {!reduce && (
                    <motion.circle
                      cx={cx}
                      cy={cy}
                      r={4}
                      fill="url(#gpm-dot)"
                      initial={{ scale: 0.8, opacity: 0.8 }}
                      animate={{ scale: [0.8, 3, 0.8], opacity: [0.8, 0, 0.8] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={p.type === "HQ" ? 5 : 3.5}
                    fill={p.type === "HQ" ? "#e879f9" : "#22d3ee"}
                    stroke="#fff"
                    strokeWidth="1.5"
                  />
                  <text
                    x={cx + 8}
                    y={cy - 4}
                    fontSize="10"
                    fill={dark ? "#fff" : "#0f172a"}
                    fontWeight="600"
                  >
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
