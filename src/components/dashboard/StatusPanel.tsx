import { ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";
import { motion } from "framer-motion";

interface PredictionResult {
  status: "normal" | "warning" | "failure";
  health_score: number;
  healthScore?: number; // For backward compatibility
  failure_probability: number;
  message: string;
  probabilities?: {
    normal: number;
    warning: number;
    failure: number;
  };
}

interface StatusPanelProps {
  prediction: PredictionResult;
}

const statusConfig = {
  normal: { icon: ShieldCheck, label: "Normal", badgeClass: "bg-success/20 text-success border-success/30", glowClass: "glow-success", barColor: "bg-success" },
  warning: { icon: ShieldAlert, label: "Warning", badgeClass: "bg-warning/20 text-warning border-warning/30", glowClass: "glow-warning", barColor: "bg-warning" },
  failure: { icon: ShieldX, label: "Failure Risk", badgeClass: "bg-destructive/20 text-destructive border-destructive/30", glowClass: "glow-danger", barColor: "bg-destructive" },
};

export default function StatusPanel({ prediction }: StatusPanelProps) {
  const cfg = statusConfig[prediction.status];
  const Icon = cfg.icon;
  
  // Use health_score if available, otherwise fall back to healthScore for backward compatibility
  const healthScore = prediction.health_score ?? prediction.healthScore ?? 0;

  return (
    <div className={`glass-card p-6 ${cfg.glowClass} transition-shadow duration-500`}>
      <div className="flex items-center gap-2 mb-6">
        <Icon size={20} className={prediction.status === "normal" ? "text-success" : prediction.status === "warning" ? "text-warning" : "text-destructive"} />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">System Status</h3>
      </div>

      <div className="flex items-center gap-3 mb-5">
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${cfg.badgeClass} uppercase tracking-wider`}>
          {cfg.label}
        </span>
      </div>

      <div className="mb-5">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-muted-foreground">Health Score</span>
          <span className="font-mono font-bold text-foreground">{healthScore}%</span>
        </div>
        <div className="h-3 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${cfg.barColor}`}
            initial={{ width: 0 }}
            animate={{ width: `${healthScore}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </div>

      <div className={`p-3 rounded-lg border text-xs ${cfg.badgeClass}`}>
        {prediction.message}
      </div>
    </div>
  );
}
