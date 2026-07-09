import { members } from "@/data/tasks";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export function TeamProgress() {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Team progress</p>
          <p className="mt-1 text-lg font-bold">This sprint</p>
        </div>
        <button className="text-[11px] font-semibold text-primary hover:underline">View all</button>
      </div>
      <ul className="mt-5 space-y-4">
        {members.slice(0, 5).map((m, i) => {
          const pct = Math.round((m.tasksDone / m.tasksTotal) * 100);
          return (
            <li key={m.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
              <div className="relative">
                <div className={cn("grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br text-[11px] font-bold text-primary-foreground", m.color)}>
                  {m.initials}
                </div>
                {m.online && <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-card" />}
              </div>
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold">{m.name}</p>
                  <p className="text-[11px] text-muted-foreground">{m.tasksDone}/{m.tasksTotal}</p>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary/60">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: i * 0.08, duration: 0.8, ease: "easeOut" }} className="h-full rounded-full bg-gradient-primary" />
                </div>
              </div>
              <p className="text-xs font-bold tabular-nums">{pct}%</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
