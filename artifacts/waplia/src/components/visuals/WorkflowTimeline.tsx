import { motion, useReducedMotion } from "framer-motion";

export interface WorkflowStep {
  step?: number | string;
  title: string;
  description: string;
}

interface Props {
  steps: WorkflowStep[];
  heading?: string;
  kicker?: string;
  variant?: "light" | "dark";
}

export function WorkflowTimeline({
  steps,
  heading = "How it works",
  kicker = "Workflow",
  variant = "light",
}: Props) {
  const reduce = useReducedMotion();
  if (!steps || steps.length === 0) return null;
  const dark = variant === "dark";
  return (
    <section className={`relative overflow-hidden py-12 sm:py-16 md:py-20 ${dark ? "bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 text-white" : "bg-slate-50 dark:bg-slate-900"}`}>
      <div className="relative mx-auto max-w-6xl px-6">
        <span className={`text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-cyan-300" : "text-cyan-600"}`}>{kicker}</span>
        <h2 className={`mt-2 text-3xl font-bold md:text-4xl ${dark ? "text-white" : "text-slate-900 dark:text-white"}`}>{heading}</h2>
        <div className="mt-8 relative sm:mt-12">
          <span aria-hidden className={`absolute left-6 top-2 hidden h-[calc(100%-1rem)] w-0.5 bg-gradient-to-b from-fuchsia-500 via-violet-500 to-cyan-500 md:block`} />
          <ol className="grid grid-cols-2 gap-3 sm:gap-4 md:block md:space-y-6">
            {steps.map((s, i) => (
              <motion.li
                key={i}
                initial={reduce ? false : { opacity: 0, x: -12 }}
                whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={reduce ? { duration: 0 } : { duration: 0.4, delay: i * 0.05 }}
                className="relative h-full md:pl-20"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-0 hidden h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 text-sm font-bold text-white shadow-lg md:inline-flex"
                >
                  {String(s.step ?? i + 1).toString().padStart(2, "0")}
                </span>
                <div className={`h-full rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-xl sm:p-5 ${dark ? "border-white/15 bg-white/5 hover:border-cyan-300/50 hover:shadow-fuchsia-500/15 backdrop-blur" : "border-slate-200 bg-white hover:border-fuchsia-300 hover:shadow-fuchsia-500/10 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-fuchsia-400/40"}`}>
                  <div className={`flex items-center gap-2 sm:gap-3 ${dark ? "" : ""}`}>
                    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-xs font-bold text-white sm:h-9 sm:w-9 md:hidden`}>
                      {String(s.step ?? i + 1).toString().padStart(2, "0")}
                    </span>
                    <h3 className={`text-base font-bold sm:text-lg ${dark ? "text-white" : "text-slate-900 dark:text-white"}`}>{s.title}</h3>
                  </div>
                  <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-slate-300" : "text-slate-600 dark:text-slate-400"}`}>{s.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
