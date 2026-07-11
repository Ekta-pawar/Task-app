import { motion } from "motion/react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({ label, value, delta, icon: Icon, gradient, index = 0 }) {
  const hasDelta = typeof delta === "number";
  const positive = delta >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="glass-card group relative overflow-hidden rounded-2xl p-5"
    >
      <div className={cn("absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-50", gradient)} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="mt-3 text-3xl font-black tracking-tight">{value}</p>
          {hasDelta && (
            <div className={cn("mt-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
              positive ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive")}>
              {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {Math.abs(delta)}% vs last week
            </div>
          )}
        </div>
        <div className={cn("grid h-11 w-11 place-items-center rounded-xl text-primary-foreground shadow-glow", gradient)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
}
