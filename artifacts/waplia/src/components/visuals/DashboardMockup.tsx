import { motion, useReducedMotion } from "framer-motion";

interface Props {
  title?: string;
  subtitle?: string;
  metrics?: Array<{ label: string; value: string }>;
  accent?: string;
  className?: string;
}

export function DashboardMockup({
  title = "Operations dashboard",
  subtitle = "Real-time KPIs",
  metrics = [
    { label: "Active users", value: "—" },
    { label: "Conversion", value: "—" },
    { label: "Revenue", value: "—" },
    { label: "Latency", value: "—" },
  ],
  accent = "from-fuchsia-500 to-cyan-500",
  className = "",
}: Props) {
  const reduce = useReducedMotion();
  const T = (base: { duration: number; delay?: number }) => (reduce ? { duration: 0 } : base);
  const bars = [38, 60, 45, 80, 55, 92, 70, 65, 88, 50, 75, 95];
  return (
    <div className={`relative w-full ${className}`}>
      <div aria-hidden className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-fuchsia-500/15 via-violet-500/10 to-cyan-500/15 blur-2xl" />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={T({ duration: 0.55 })}
        className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-fuchsia-500/10 dark:border-slate-700 dark:bg-slate-950"
      >
        <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-3 text-[10px] font-medium text-slate-500">app.waplia.com / dashboard</span>
        </div>
        <div className="p-5">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-300">{subtitle}</div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">{title}</div>
            </div>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">● Live</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {metrics.slice(0, 4).map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={T({ duration: 0.35, delay: 0.08 + i * 0.05 })}
                className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-3 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950"
              >
                <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">{m.label}</div>
                <div className={`mt-1 bg-gradient-to-br ${accent} bg-clip-text text-lg font-bold text-transparent`}>{m.value}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="mb-3 flex items-end justify-between gap-1.5">
              {bars.map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={T({ duration: 0.5, delay: 0.3 + i * 0.04 })}
                  style={{ transformOrigin: "bottom", height: `${h * 0.9 + 10}px` }}
                  className={`flex-1 rounded-t bg-gradient-to-t ${accent} opacity-90`}
                />
              ))}
            </div>
            <div className="flex justify-between text-[9px] text-slate-500">
              <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
