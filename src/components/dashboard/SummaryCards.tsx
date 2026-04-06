import { Thermometer, Activity, Gauge, Clock, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

interface SummaryCardsProps {
  temperature: number;
  vibration: number;
  load: number;
  runtime: number;
  healthScore: number;
}

const cards = [
  { key: "temperature", label: "Temperature", unit: "°C", icon: Thermometer, color: "text-chart-amber" },
  { key: "vibration", label: "Vibration", unit: "mm/s", icon: Activity, color: "text-chart-cyan" },
  { key: "load", label: "Load", unit: "%", icon: Gauge, color: "text-chart-purple" },
  { key: "runtime", label: "Runtime", unit: "hrs", icon: Clock, color: "text-chart-green" },
  { key: "healthScore", label: "Health Score", unit: "%", icon: HeartPulse, color: "text-primary" },
] as const;

export default function SummaryCards({ temperature, vibration, load, runtime, healthScore }: SummaryCardsProps) {
  const values: Record<string, number> = { temperature, vibration, load, runtime, healthScore };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        const val = values[card.key];
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-4 hover:border-primary/30 transition-all duration-300 group"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className={`p-2 rounded-lg bg-secondary ${card.color}`}>
                <Icon size={18} />
              </div>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{card.label}</span>
            </div>
            <p className="text-2xl font-bold font-mono tabular-nums">
              {card.key === "vibration" ? val.toFixed(1) : Math.round(val)}
              <span className="text-sm text-muted-foreground ml-1">{card.unit}</span>
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
