import { TaskCard } from "./TaskCard";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const meta = {
  todo: { label: "To do", accent: "bg-muted-foreground" },
  "in-progress": { label: "In progress", accent: "bg-gradient-primary" },
  review: { label: "In review", accent: "bg-gradient-accent" },
  done: { label: "Done", accent: "bg-gradient-success" },
};

export function TaskColumn({ status, tasks, onAddClick }) {
  const m = meta[status];
  return (
    <div className="flex min-h-[400px] w-full flex-col rounded-2xl border border-border/50 bg-secondary/20 p-3">
      <div className="flex items-center justify-between px-2 pb-3">
        <div className="flex items-center gap-2">
          <span className={cn("h-2 w-2 rounded-full", m.accent)} />
          <p className="text-xs font-bold uppercase tracking-wider">{m.label}</p>
          <span className="rounded-full bg-secondary/70 px-2 py-0.5 text-[10px] font-bold text-muted-foreground">{tasks.length}</span>
        </div>
        <button onClick={onAddClick} className="rounded-lg p-1 text-muted-foreground transition hover:bg-secondary hover:text-foreground">
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {tasks.map((t, i) => (
          <TaskCard key={t.id} task={t} index={i} />
        ))}
      </div>
    </div>
  );
}
