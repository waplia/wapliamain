import { motion, useReducedMotion } from "framer-motion";
import type { ComponentType } from "react";

interface Bullet {
  icon?: ComponentType<{ className?: string }>;
  label: string;
}

interface Props {
  title?: string;
  subtitle?: string;
  bullets?: Bullet[];
  accent?: string;
  className?: string;
}

export function MobileFrameMockup({
  title = "Live dashboard",
  subtitle = "Your data, in real-time",
  bullets = [],
  accent = "from-fuchsia-500 via-violet-500 to-cyan-500",
  className = "",
}: Props) {
  const reduce = useReducedMotion();
  const T = (base: { duration: number; delay?: number }) => (reduce ? { duration: 0 } : base);
  return (
    <div className={`relative mx-auto w-full max-w-[280px] ${className}`}>
      <div aria-hidden className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-fuchsia-500/20 via-violet-500/15 to-cyan-500/20 blur-2xl" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={T({ duration: 0.6 })}
        className="relative aspect-[9/19] rounded-[2.6rem] border border-slate-200 bg-slate-900 p-2 shadow-2xl shadow-fuchsia-500/20 ring-1 ring-slate-200/60 dark:border-slate-700 dark:ring-slate-800"
      >
        <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-slate-950" />
        <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950">
          <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-br ${accent} opacity-90`} />
          <div className="relative px-4 pt-10 text-white">
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/70">{subtitle}</div>
            <div className="mt-1 text-lg font-bold">{title}</div>
          </div>
          <div className="relative mt-4 space-y-2 px-3">
            {bullets.slice(0, 5).map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={T({ duration: 0.4, delay: 0.1 + i * 0.06 })}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 backdrop-blur"
              >
                {b.icon ? <b.icon className="h-4 w-4 text-cyan-300" /> : <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />}
                <span className="truncate text-[11px] font-medium text-white">{b.label}</span>
              </motion.div>
            ))}
          </div>
          <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/10 p-3 backdrop-blur">
            <div className="flex items-end justify-between gap-1">
              {[60, 35, 80, 50, 90, 65, 75].map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={T({ duration: 0.5, delay: 0.4 + i * 0.05 })}
                  style={{ transformOrigin: "bottom", height: `${h}%` }}
                  className={`w-2 rounded-sm bg-gradient-to-t ${accent}`}
                />
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between text-[9px] text-white/80">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
