import { Search, Menu, Plus } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { NewTaskDialog } from "@/components/tasks/NewTaskDialog";

function initialsOf(name) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "?";
}

export function Topbar({ title, subtitle, onMenu }) {
  const [openProfile, setOpenProfile] = useState(false);
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/60 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          onClick={onMenu}
          className="rounded-lg border border-border/60 p-2 text-muted-foreground hover:text-foreground lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-bold tracking-tight sm:text-xl">{title}</h1>
          {subtitle && <p className="hidden truncate text-xs text-muted-foreground sm:block">{subtitle}</p>}
        </div>

        <div className="relative hidden max-w-xs flex-1 md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tasks, people, tags..."
            className="w-full rounded-xl border border-border/60 bg-secondary/40 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-primary/60 focus:bg-secondary/70"
          />
        </div>

        <button
          onClick={() => setTaskDialogOpen(true)}
          className="hidden items-center gap-2 rounded-xl bg-gradient-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] sm:flex"
        >
          <Plus className="h-4 w-4" /> New task
        </button>

        {user ? (
          <div className="relative">
            <button
              onClick={() => setOpenProfile((v) => !v)}
              className="flex items-center gap-2 rounded-xl border border-border/60 bg-secondary/40 p-1 pr-3 transition hover:bg-secondary/70"
            >
              <div className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-primary text-[11px] font-bold text-primary-foreground">
                {initialsOf(user.name)}
              </div>
              <span className="hidden text-xs font-semibold sm:block">{user.name.split(" ")[0]}</span>
            </button>
            <AnimatePresence>
              {openProfile && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  className="absolute right-0 top-full z-40 mt-2 w-56 glass-card rounded-2xl p-2"
                >
                  <div className="px-3 py-2">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-[11px] text-muted-foreground">{user.email}</p>
                  </div>
                  <div className="my-1 h-px bg-border/60" />
                  {["View profile", "Preferences", "Keyboard shortcuts"].map((label) => (
                    <button key={label} className="w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-secondary/60">
                      {label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      logout();
                      setOpenProfile(false);
                    }}
                    className="w-full rounded-lg px-3 py-2 text-left text-xs text-destructive hover:bg-secondary/60"
                  >
                    Sign out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <Link
            to="/login"
            className={cn(
              "flex items-center gap-2 rounded-xl bg-gradient-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]",
            )}
          >
            Log in
          </Link>
        )}
      </div>
      <NewTaskDialog open={taskDialogOpen} onOpenChange={setTaskDialogOpen} />
    </header>
  );
}
