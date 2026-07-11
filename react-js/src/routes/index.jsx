import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { ProductivityChart } from "@/components/dashboard/ProductivityChart";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { UpcomingList } from "@/components/dashboard/UpcomingList";
import { DistributionChart } from "@/components/dashboard/DistributionChart";
import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { CheckCircle2, Clock, ListTodo } from "lucide-react";
import { useTasks } from "@/lib/tasks-store";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/")({
  component: DashboardPage,
});

function DashboardPage() {
  const { tasks } = useTasks();
  const { user } = useAuth();
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "completed").length;
  const pending = tasks.filter((t) => t.status === "pending").length;

  return (
    <AppShell title="Dashboard" subtitle="Overview of your workspace">
      <div className="mx-auto max-w-7xl space-y-6">
        <HeroBanner name={user?.name?.split(" ")[0] || "there"} pending={pending} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard index={0} label="Total tasks" value={total} icon={ListTodo} gradient="bg-gradient-primary" />
          <StatCard index={1} label="Completed" value={done} icon={CheckCircle2} gradient="bg-gradient-success" />
          <StatCard index={2} label="Pending" value={pending} icon={Clock} gradient="bg-gradient-primary" />
        </div>

        <ProductivityChart />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2"><ActivityChart /></div>
          <DistributionChart />
        </div>

        <UpcomingList />
      </div>
    </AppShell>
  );
}
