import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import type { MachineReading } from "@/lib/machine-data";

interface MachineChartsProps {
  data: MachineReading[];
}

const chartConfigs = [
  { key: "temperature" as const, label: "Temperature (°C)", color: "hsl(38, 92%, 50%)", gradient: "amber" },
  { key: "vibration" as const, label: "Vibration (mm/s)", color: "hsl(185, 72%, 48%)", gradient: "cyan" },
  { key: "load" as const, label: "Load (%)", color: "hsl(265, 60%, 58%)", gradient: "purple" },
  { key: "runtime" as const, label: "Runtime (hours)", color: "hsl(152, 60%, 44%)", gradient: "green" },
];

export default function MachineCharts({ data }: MachineChartsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {chartConfigs.map((cfg) => (
        <div key={cfg.key} className="glass-card p-5">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">{cfg.label}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id={`grad-${cfg.gradient}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={cfg.color} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={cfg.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 14%)" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: "hsl(215, 12%, 52%)" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(215, 12%, 52%)" }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(220, 18%, 10%)",
                  border: "1px solid hsl(220, 14%, 16%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "hsl(210, 20%, 92%)",
                }}
              />
              <Area type="monotone" dataKey={cfg.key} stroke={cfg.color} strokeWidth={2} fill={`url(#grad-${cfg.gradient})`} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ))}
    </div>
  );
}
