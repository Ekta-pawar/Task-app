import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { TaskColumn } from "@/components/tasks/TaskColumn";
import { NewTaskDialog } from "@/components/tasks/NewTaskDialog";
import { useTasks } from "@/lib/tasks-store";
import { Search, Filter, Plus } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/board")({
  head: () => ({ meta: [{ title: "Board — Flowdesk" }, { name: "description", content: "Kanban board to move tasks between stages." }] }),
  component: BoardPage,
});

const columns = ["todo", "in-progress", "review", "done"];

function BoardPage() {
  const { tasks } = useTasks();
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogStatus, setDialogStatus] = useState("todo");
  const filtered = tasks.filter((t) => t.title.toLowerCase().includes(query.toLowerCase()));

  const openDialogFor = (status) => {
    setDialogStatus(status);
    setDialogOpen(true);
  };

  return (
    <AppShell title="Board" subtitle="Drag tasks across stages">
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:flex-wrap">
          <div className="relative min-w-0 flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tasks..."
              className="w-full rounded-xl border border-border/60 bg-secondary/40 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary/60"
            />
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-secondary/40 px-3 py-2 text-xs font-semibold hover:bg-secondary/70">
            <Filter className="h-4 w-4" /> Filter
          </button>
          <button
            onClick={() => openDialogFor("todo")}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-3 py-2 text-xs font-bold text-primary-foreground shadow-glow"
          >
            <Plus className="h-4 w-4" /> Add task
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {columns.map((c) => (
            <TaskColumn key={c} status={c} tasks={filtered.filter((t) => t.status === c)} onAddClick={() => openDialogFor(c)} />
          ))}
        </div>
      </div>

      <NewTaskDialog open={dialogOpen} onOpenChange={setDialogOpen} defaultStatus={dialogStatus} key={dialogStatus} />
    </AppShell>
  );
}
