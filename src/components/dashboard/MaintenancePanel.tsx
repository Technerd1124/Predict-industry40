import { Wrench, CheckCircle, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

interface MaintenancePanelProps {
  suggestions: string[];
}

export default function MaintenancePanel({ suggestions }: MaintenancePanelProps) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <Wrench size={20} className="text-primary" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Maintenance Suggestions</h3>
      </div>
      <div className="space-y-3">
        {suggestions.map((s, i) => {
          const isHealthy = s.includes("healthy") || s.includes("No immediate");
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 border border-border/50"
            >
              {isHealthy ? (
                <CheckCircle size={16} className="text-success mt-0.5 shrink-0" />
              ) : (
                <AlertTriangle size={16} className="text-warning mt-0.5 shrink-0" />
              )}
              <span className="text-sm text-secondary-foreground">{s}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
