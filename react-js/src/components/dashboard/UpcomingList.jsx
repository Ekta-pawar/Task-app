import { useTasks } from "@/lib/tasks-store";
import { Calendar, MessageSquare, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";

const priorityColor = {
  high: "bg-destructive/15 text-destructive",
  medium: "bg-warning/15 text-warning",
  low: "bg-primary/15 text-primary",
};

export function UpcomingList() {
  const { tasks } = useTasks();
  const upcoming = [...tasks].filter((t) => t.status !== "done").slice(0, 5);
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Coming up</p>
          <p className="mt-1 text-lg font-bold">Priority tasks</p>
        </div>
        <button className="text-[11px] font-semibold text-primary hover:underline">See all</button>
      </div>
      <ul className="mt-4 space-y-3">
        {upcoming.map((t) => (
          <li key={t.id} className="group flex items-center gap-3 rounded-xl border border-transparent p-3 transition hover:border-border/60 hover:bg-secondary/40">
            <div className={cn("h-10 w-1.5 shrink-0 rounded-full", t.priority === "high" ? "bg-gradient-accent" : t.priority === "medium" ? "bg-gradient-success" : "bg-gradient-primary")} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{t.title}</p>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{t.dueDate}</span>
                <span className="inline-flex items-center gap-1"><MessageSquare className="h-3 w-3" />{t.comments}</span>
                <span className="inline-flex items-center gap-1"><Paperclip className="h-3 w-3" />{t.attachments}</span>
              </div>
            </div>
            <span className={cn("hidden shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider sm:inline-block", priorityColor[t.priority])}>{t.priority}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
