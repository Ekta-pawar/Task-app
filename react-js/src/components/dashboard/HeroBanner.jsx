import { motion } from "motion/react";
import { Sparkles, Zap } from "lucide-react";

export function HeroBanner({ name }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl border border-border/60 p-6 sm:p-8"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.25 0.06 260) 0%, oklch(0.82 0.05 219.67) 60%, oklch(0.28 0.08 300) 100%)",
      }}
    >
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />
      <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />
      <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
            <Sparkles className="h-3 w-3 text-primary" /> Good afternoon
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
            Welcome back, <span className="text-gradient-primary">{name}</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-white/70">
            You have 6 tasks due this week and 3 in review. Momentum is up 18% — keep the streak going.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-glow transition-transform hover:scale-[1.04]">
              <Zap className="h-3.5 w-3.5" /> Quick add task
            </button>
            <button className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20">
              View timeline
            </button>
          </div>
        </div>
        <div className="hidden sm:block">
          <div className="relative h-28 w-28 rounded-3xl bg-gradient-primary p-1 shadow-glow">
            <div className="grid h-full w-full place-items-center rounded-[calc(1.5rem-4px)] bg-background/70 backdrop-blur">
              <div className="text-center">
                <p className="text-3xl font-black tabular-nums text-gradient-primary">92</p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Focus score</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
