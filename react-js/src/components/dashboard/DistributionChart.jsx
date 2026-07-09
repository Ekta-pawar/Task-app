import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { distribution } from "@/data/tasks";

export function DistributionChart() {
  const total = distribution.reduce((a, b) => a + b.value, 0);
  return (
    <div className="glass-card rounded-2xl p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Task distribution</p>
      <p className="mt-1 text-lg font-bold">By category</p>
      <div className="mt-2 flex items-center gap-4">
        <div className="relative h-40 w-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={distribution} dataKey="value" innerRadius={50} outerRadius={70} paddingAngle={3} stroke="none">
                {distribution.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-2xl font-black">{total}</p>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Tasks</p>
          </div>
        </div>
        <ul className="flex-1 space-y-2">
          {distribution.map((d) => (
            <li key={d.name} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color }} />
                {d.name}
              </span>
              <span className="font-bold tabular-nums text-muted-foreground">{d.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
