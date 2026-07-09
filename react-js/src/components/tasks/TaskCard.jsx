import { members } from "@/data/tasks";
import { MessageSquare, Paperclip, Calendar } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const priorityBadge = {
  high: "bg-destructive/15 text-destructive",
  medium: "bg-warning/15 text-warning",
  low: "bg-primary/15 text-primary",
};

export function TaskCard({ task, index = 0 }) {
  const assignees = task.assignees.map((id) => members.find((m) => m.id === id)).filter(Boolean);
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ y: -3 }}
      className="glass-card cursor-grab rounded-xl p-4 active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {task.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-secondary/60 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase", priorityBadge[task.priority])}>
          {task.priority}
        </span>
      </div>
      <p className="mt-3 text-sm font-semibold leading-snug">{task.title}</p>
      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{task.description}</p>
      <div className="mt-3">
        <div className="flex justify-between text-[10px] font-semibold text-muted-foreground">
          <span>Progress</span>
          <span className="tabular-nums">{task.progress}%</span>
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary/60">
          <motion.div initial={{ width: 0 }} animate={{ width: `${task.progress}%` }} transition={{ duration: 0.7, ease: "easeOut" }} className="h-full rounded-full bg-gradient-primary" />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex -space-x-2">
          {assignees.map((a) => (
            <div key={a.id} className={cn("grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br text-[10px] font-bold text-primary-foreground ring-2 ring-card", a.color)}>
              {a.initials}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{task.dueDate.slice(5)}</span>
          <span className="inline-flex items-center gap-1"><MessageSquare className="h-3 w-3" />{task.comments}</span>
          <span className="inline-flex items-center gap-1"><Paperclip className="h-3 w-3" />{task.attachments}</span>
        </div>
      </div>
    </motion.div>
  );
}
