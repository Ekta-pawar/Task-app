import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { ProductivityChart } from "@/components/dashboard/ProductivityChart";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { DistributionChart } from "@/components/dashboard/DistributionChart";
import { StatCard } from "@/components/dashboard/StatCard";
import { TrendingUp, Timer, Target, Flame } from "lucide-react";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — Flowdesk" }, { name: "description", content: "Track velocity, focus and team throughput." }] }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  return (
    <AppShell title="Analytics" subtitle="Velocity, focus and momentum">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard index={0} label="Velocity" value="92" delta={14} icon={TrendingUp} gradient="bg-gradient-primary" />
          <StatCard index={1} label="Avg. focus time" value="4.2h" delta={6} icon={Timer} gradient="bg-gradient-accent" />
          <StatCard index={2} label="On-time rate" value="87%" delta={4} icon={Target} gradient="bg-gradient-success" />
          <StatCard index={3} label="Streak" value="12 days" delta={22} icon={Flame} gradient="bg-gradient-accent" />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2"><ProductivityChart /></div>
          <DistributionChart />
        </div>
        <ActivityChart />
      </div>
    </AppShell>
  );
}
