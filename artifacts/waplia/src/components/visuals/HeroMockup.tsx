import { motion, useReducedMotion } from "framer-motion";

export function HeroMockup({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion();
  const T = (base: { duration: number; delay?: number }) =>
    reduce ? { duration: 0 } : base;
  const fade = reduce ? { opacity: 1, y: 0, x: 0, scale: 1, pathLength: 1 } : undefined;
  return (
    <div className={`relative aspect-[4/3] w-full ${compact ? "max-w-[420px]" : "max-w-[560px]"}`}>
      {/* Slow rotating ring halo */}
      {!reduce && (
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-ring-spin relative h-[88%] w-[88%] rounded-full" style={{ animationDuration: "60s" }}>
            <span className="absolute inset-0 rounded-full border border-dashed border-fuchsia-300/15" />
            <span className="absolute -inset-4 rounded-full border border-cyan-300/10" />
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-400/60 shadow-[0_0_12px_rgba(232,121,249,0.7)]" />
            <span className="absolute right-0 top-1/2 h-1.5 w-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/60 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
          </div>
        </div>
      )}
      {/* Connecting dashed lines */}
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 560 420"
        fill="none"
      >
        <motion.path
          d="M120 220 Q 220 120 360 160"
          stroke="url(#hg1)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          initial={fade ?? { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={T({ duration: 1.6, delay: 0.4 })}
        />
        <motion.path
          d="M380 280 Q 280 320 180 300"
          stroke="url(#hg2)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          initial={fade ?? { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={T({ duration: 1.6, delay: 0.6 })}
        />
        <defs>
          <linearGradient id="hg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#e879f9" />
          </linearGradient>
          <linearGradient id="hg2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e879f9" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>

      {/* Dashboard mockup */}
      <motion.div
        initial={fade ?? { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={T({ duration: 0.7, delay: 0.2 })}
        className="absolute left-2 top-6 w-[78%] rounded-2xl border border-white/15 bg-slate-900/80 p-4 shadow-2xl shadow-fuchsia-500/20 backdrop-blur"
      >
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="ml-3 h-2 flex-1 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Active" value="12.4k" tone="from-cyan-400 to-fuchsia-500" />
          <Stat label="MRR" value="$48k" tone="from-fuchsia-500 to-orange-400" />
          <Stat label="Up" value="99.9%" tone="from-emerald-400 to-cyan-500" />
        </div>
        <div className="mt-3 h-24 overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 p-2">
          <svg viewBox="0 0 200 80" className="h-full w-full">
            <defs>
              <linearGradient id="chartg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#22d3ee" stopOpacity="0.5" />
                <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M0,60 L20,50 L40,55 L60,40 L80,42 L100,28 L120,32 L140,18 L160,22 L180,10 L200,14 L200,80 L0,80 Z"
              fill="url(#chartg)"
              initial={fade ?? { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={T({ duration: 1, delay: 0.8 })}
            />
            <motion.path
              d="M0,60 L20,50 L40,55 L60,40 L80,42 L100,28 L120,32 L140,18 L160,22 L180,10 L200,14"
              stroke="#22d3ee"
              strokeWidth="1.6"
              fill="none"
              initial={fade ?? { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={T({ duration: 1.4, delay: 0.6 })}
            />
          </svg>
        </div>
      </motion.div>

      {/* Phone mockup */}
      <motion.div
        initial={fade ?? { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={T({ duration: 0.7, delay: 0.4 })}
        className={`absolute bottom-2 right-2 w-[34%] rounded-[1.4rem] border border-white/20 bg-gradient-to-br from-slate-900 to-slate-950 p-2 shadow-2xl shadow-cyan-500/20 ${reduce ? "" : "animate-float"}`}
        style={reduce ? undefined : { animationDuration: "8s" }}
      >
        <div className="rounded-[1.1rem] bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 p-3">
          <div className="mb-2 h-1.5 w-10 rounded-full bg-white/20" />
          <div className="mb-2 h-3 w-full rounded bg-white/15" />
          <div className="mb-3 h-3 w-2/3 rounded bg-white/10" />
          <div className="space-y-1.5">
            <div className="h-7 rounded-md bg-gradient-to-r from-fuchsia-500/40 to-cyan-500/40" />
            <div className="h-7 rounded-md bg-white/10" />
            <div className="h-7 rounded-md bg-white/10" />
          </div>
          <div className="mt-3 h-8 rounded-md bg-gradient-to-br from-cyan-400 to-fuchsia-500" />
        </div>
      </motion.div>

      {/* Floating "deploy success" notification — top right */}
      <motion.div
        initial={fade ?? { opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={T({ duration: 0.55, delay: 0.9 })}
        className={`absolute right-1 top-1 flex items-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-500/15 px-3 py-1.5 text-[10px] font-medium text-emerald-100 shadow-lg shadow-emerald-500/20 backdrop-blur ${reduce ? "" : "animate-float"}`}
        style={reduce ? undefined : { animationDuration: "7s", animationDelay: "1.5s" }}
      >
        <span className="relative flex h-2 w-2">
          {!reduce && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          )}
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
        </span>
        Deploy succeeded
      </motion.div>

      {/* Floating "+128 users" pill — middle right */}
      <motion.div
        initial={fade ?? { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={T({ duration: 0.6, delay: 1.05 })}
        className={`absolute right-0 top-[42%] rounded-2xl border border-white/15 bg-gradient-to-br from-fuchsia-500/30 to-cyan-500/30 px-3 py-2 shadow-lg shadow-fuchsia-500/30 backdrop-blur ${reduce ? "" : "animate-float"}`}
        style={reduce ? undefined : { animationDuration: "9s", animationDelay: "0.8s" }}
      >
        <div className="text-[9px] uppercase tracking-wider text-white/70">New users</div>
        <div className="bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-base font-bold text-transparent">
          +128 today
        </div>
      </motion.div>

      {/* AI workflow card */}
      <motion.div
        initial={fade ?? { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={T({ duration: 0.6, delay: 0.7 })}
        className="absolute -left-3 bottom-4 w-[44%] rounded-xl border border-white/15 bg-slate-900/80 p-3 shadow-xl shadow-fuchsia-500/20 backdrop-blur"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-xs font-bold text-white">
            AI
          </span>
          <div>
            <div className="text-[10px] font-semibold text-white">Agent workflow</div>
            <div className="text-[9px] text-cyan-300">3 steps · running</div>
          </div>
        </div>
        <div className="mt-2 space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Ingest
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Analyse
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-white/80">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" /> Deliver
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-2">
      <div className={`bg-gradient-to-br ${tone} bg-clip-text text-sm font-bold text-transparent`}>
        {value}
      </div>
      <div className="text-[9px] uppercase tracking-wider text-white/60">{label}</div>
    </div>
  );
}
