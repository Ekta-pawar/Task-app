import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { motion } from "motion/react";

export function AppShell({ children, title, subtitle }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen w-full text-foreground">
      <Sidebar mobileOpen={open} onClose={() => setOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <Topbar title={title} subtitle={subtitle} onMenu={() => setOpen(true)} />
        <motion.main
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex-1 px-4 pb-10 pt-4 sm:px-6 lg:px-8"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
