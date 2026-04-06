import { useState } from "react";
import { ShieldAlert, ShieldCheck, ShieldX, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { generateTimeSeriesData, predict } from "@/lib/machine-data";

interface AlertEntry {
  id: number;
  status: "normal" | "warning" | "failure";
  message: string;
  healthScore: number;
  timestamp: string;
  emailSent?: boolean;
}

export default function Alerts() {
  const [alerts] = useState<AlertEntry[]>(() => {
    const entries: AlertEntry[] = [];
    for (let i = 0; i < 8; i++) {
      const data = generateTimeSeriesData();
      const latest = data[data.length - 1];
      const pred = predict(latest.temperature, latest.vibration, latest.load, latest.runtime);
      entries.push({
        id: i,
        status: pred.status,
        message: pred.message,
        healthScore: pred.healthScore,
        timestamp: new Date(Date.now() - i * 3600000).toLocaleString(),
        emailSent: pred.status === "failure",
      });
    }
    return entries;
  });

  const iconMap = { normal: ShieldCheck, warning: ShieldAlert, failure: ShieldX };
  const colorMap = {
    normal: "text-success bg-success/10 border-success/30",
    warning: "text-warning bg-warning/10 border-warning/30",
    failure: "text-destructive bg-destructive/10 border-destructive/30",
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Alerts History</h2>
      <div className="space-y-3">
        {alerts.map((alert, i) => {
          const Icon = iconMap[alert.status];
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`glass-card p-4 flex items-center gap-4 border ${colorMap[alert.status]}`}
            >
              <Icon size={22} className="shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{alert.message}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock size={12} /> {alert.timestamp}
                  </span>
                  <span className="text-xs font-mono">Score: {alert.healthScore}%</span>
                </div>
              </div>
              {alert.emailSent && (
                <div className="flex items-center gap-1 text-xs text-destructive bg-destructive/10 px-2 py-1 rounded-full border border-destructive/30">
                  <Mail size={12} />
                  <span>Email Sent</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
