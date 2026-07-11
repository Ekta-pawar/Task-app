import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export function HeroBanner({ name, pending = 0 }) {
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
      <div className="relative">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
            <Sparkles className="h-3 w-3 text-primary" /> Good afternoon
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
            Welcome back, <span className="text-gradient-primary">{name}</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-white/70">
            {pending > 0
              ? `You have ${pending} task${pending === 1 ? "" : "s"} pending. Keep the streak going.`
              : "You're all caught up. Nothing pending right now."}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
