import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { ProductivityChart } from "@/components/dashboard/ProductivityChart";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { TeamProgress } from "@/components/dashboard/TeamProgress";
import { UpcomingList } from "@/components/dashboard/UpcomingList";
import { DistributionChart } from "@/components/dashboard/DistributionChart";
import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { CheckCircle2, Clock, ListTodo, Loader2 } from "lucide-react";
import { members } from "@/data/tasks";
import { useTasks } from "@/lib/tasks-store";

export const Route = createFileRoute("/")({
  component: DashboardPage,
});

function DashboardPage() {
  const { tasks } = useTasks();
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "done").length;
  const pending = tasks.filter((t) => t.status === "todo").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const me = members[0];

  return (
    <AppShell title="Dashboard" subtitle="Overview of your workspace">
      <div className="mx-auto max-w-7xl space-y-6">
        <HeroBanner name={me.name.split(" ")[0]} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard index={0} label="Total tasks" value={total} delta={12} icon={ListTodo} gradient="bg-gradient-primary" />
          <StatCard index={1} label="Completed" value={done} delta={8} icon={CheckCircle2} gradient="bg-gradient-success" />
          <StatCard index={2} label="In progress" value={inProgress} delta={-4} icon={Loader2} gradient="bg-gradient-accent" />
          <StatCard index={3} label="Pending" value={pending} delta={3} icon={Clock} gradient="bg-gradient-primary" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2"><ProductivityChart /></div>
          <TeamProgress />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2"><ActivityChart /></div>
          <DistributionChart />
        </div>

        <UpcomingList />
      </div>
    </AppShell>
  );
}
