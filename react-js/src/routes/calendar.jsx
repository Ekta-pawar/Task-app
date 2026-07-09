import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { useTasks } from "@/lib/tasks-store";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calendar")({
  head: () => ({ meta: [{ title: "Calendar — Flowdesk" }, { name: "description", content: "See tasks laid out across the month." }] }),
  component: CalendarPage,
});

function CalendarPage() {
  const { tasks } = useTasks();
  const [cursor, setCursor] = useState(new Date(2026, 6, 1));
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const monthLabel = cursor.toLocaleString("en-US", { month: "long", year: "numeric" });
  const first = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startWeekday = first.getDay();
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const tasksByDay = {};
  tasks.forEach((t) => {
    const d = new Date(t.dueDate);
    if (d.getMonth() === month && d.getFullYear() === year) {
      const day = d.getDate();
      tasksByDay[day] = tasksByDay[day] || [];
      tasksByDay[day].push(t);
    }
  });

  const today = new Date();

  return (
    <AppShell title="Calendar" subtitle="Deadlines at a glance">
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="glass-card flex items-center justify-between rounded-2xl p-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{tasks.length} tasks scheduled</p>
            <p className="mt-1 text-xl font-black">{monthLabel}</p>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => setCursor(new Date(year, month - 1, 1))} className="rounded-lg border border-border/60 p-2 hover:bg-secondary/60"><ChevronLeft className="h-4 w-4" /></button>
            <button onClick={() => setCursor(new Date())} className="rounded-lg border border-border/60 px-3 py-1.5 text-xs font-semibold hover:bg-secondary/60">Today</button>
            <button onClick={() => setCursor(new Date(year, month + 1, 1))} className="rounded-lg border border-border/60 p-2 hover:bg-secondary/60"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-3 sm:p-5">
          <div className="grid grid-cols-7 gap-1 pb-2 text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {cells.map((day, i) => {
              const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
              const dayTasks = day ? tasksByDay[day] ?? [] : [];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.008 }}
                  className={cn(
                    "min-h-20 rounded-xl border border-border/40 p-1.5 sm:min-h-28 sm:p-2",
                    day ? "bg-secondary/20 hover:bg-secondary/40" : "opacity-30",
                    isToday && "border-primary/70 ring-2 ring-primary/40",
                  )}
                >
                  {day && (
                    <>
                      <p className={cn("text-[11px] font-bold", isToday ? "text-primary" : "text-muted-foreground")}>{day}</p>
                      <div className="mt-1 space-y-1">
                        {dayTasks.slice(0, 2).map((t) => (
                          <div key={t.id} className={cn(
                            "truncate rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
                            t.priority === "high" ? "bg-accent/25 text-accent" : t.priority === "medium" ? "bg-warning/20 text-warning" : "bg-primary/20 text-primary"
                          )}>{t.title}</div>
                        ))}
                        {dayTasks.length > 2 && (
                          <p className="text-[10px] text-muted-foreground">+{dayTasks.length - 2} more</p>
                        )}
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
