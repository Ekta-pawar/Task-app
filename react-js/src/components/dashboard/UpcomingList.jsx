import { useTasks } from "@/lib/tasks-store";
import { Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export function UpcomingList() {
  const { tasks } = useTasks();
  const upcoming = [...tasks].filter((t) => t.status !== "completed").slice(0, 5);
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Coming up</p>
          <p className="mt-1 text-lg font-bold">Pending tasks</p>
        </div>
      </div>
      {upcoming.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No pending tasks. You're all caught up.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {upcoming.map((t) => (
            <li key={t.id} className="group flex items-center gap-3 rounded-xl border border-transparent p-3 transition hover:border-border/60 hover:bg-secondary/40">
              <div className={cn("h-10 w-1.5 shrink-0 rounded-full bg-gradient-primary")} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{t.title}</p>
                {t.date && (
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(t.date).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
              <span className="hidden shrink-0 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary sm:inline-block">
                {t.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
