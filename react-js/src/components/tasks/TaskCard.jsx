import { Calendar, Trash2, CheckCircle2, Circle } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useTasks } from "@/lib/tasks-store";

const statusBadge = {
  pending: "bg-primary/15 text-primary",
  completed: "bg-success/15 text-success",
};

export function TaskCard({ task, index = 0 }) {
  const { updateTask, removeTask } = useTasks();

  const toggleStatus = () => {
    updateTask(task.id, { status: task.status === "completed" ? "pending" : "completed" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ y: -3 }}
      className="glass-card rounded-xl p-4"
    >
      <div className="flex items-start justify-between gap-2">
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase", statusBadge[task.status])}>
          {task.status}
        </span>
        <button onClick={() => removeTask(task.id)} className="text-muted-foreground transition hover:text-destructive" aria-label="Delete task">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mt-3 text-sm font-semibold leading-snug">{task.title}</p>
      {task.description && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{task.description}</p>}
      <div className="mt-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {task.date ? new Date(task.date).toLocaleDateString() : ""}
        </span>
        <button
          onClick={toggleStatus}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
        >
          {task.status === "completed" ? <Circle className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
          {task.status === "completed" ? "Mark pending" : "Mark done"}
        </button>
      </div>
    </motion.div>
  );
}
