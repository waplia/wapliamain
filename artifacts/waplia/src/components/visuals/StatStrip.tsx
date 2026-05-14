import { motion, useReducedMotion } from "framer-motion";

export interface Stat {
  value: string;
  label: string;
}

interface Props {
  stats: Stat[];
  variant?: "light" | "dark";
  className?: string;
}

export function StatStrip({ stats, variant = "light", className = "" }: Props) {
  const reduce = useReducedMotion();
  if (!stats || stats.length === 0) return null;
  const dark = variant === "dark";
  return (
    <section className={`relative border-y py-10 ${dark ? "border-white/10 bg-slate-950 text-white" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"} ${className}`}>
      <div className={`mx-auto grid max-w-6xl gap-6 px-6 ${stats.length <= 3 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, delay: i * 0.04 }}
            className="text-center"
          >
            <div className="bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">{s.value}</div>
            <div className={`mt-1 text-xs font-semibold uppercase tracking-wider ${dark ? "text-slate-400" : "text-slate-500"}`}>{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
